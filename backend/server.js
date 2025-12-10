require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const db = require('./models'); // your sequelize models
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Accelpix
const apidata = require('pix-apidata'); // npm package used by Accelpix
// NOTE: If package name is different in their docs, use that name and install accordingly.

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // restrict to your frontend origin in production
    methods: ['GET','POST'],
  },
});

app.use(cors());
app.use(express.json());

// Basic route
app.get('/', (req, res) => res.send('NextTrade Backend Server is running...'));

// existing routes
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);

/* --------------------------
   Socket.IO: broadcast market data
   -------------------------- */
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // client may request subscribe/unsubscribe to specific symbols (optional)
  socket.on('subscribe', (symbols = []) => {
    console.log(`Socket ${socket.id} subscribe to:`, symbols);
    // you can keep track per-socket subscriptions if needed
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

/* --------------------------
   Accelpix streaming setup
   -------------------------- */
const ACCELPIX_API_KEY = process.env.ACCELPIX_API_KEY;
const ACCELPIX_SERVER = 'apidata.accelpix.in'; // per docs

let accelpixInitialized = false;
let accelpixInitAttempts = 0;
const MAX_INIT_RETRIES = 5;

async function startAccelpix() {
  if (!ACCELPIX_API_KEY) {
    console.error('ACCELPIX_API_KEY not set in env');
    return;
  }

  try {
    console.log('Initializing Accelpix...');
    await apidata.initialize(ACCELPIX_API_KEY, ACCELPIX_SERVER);
    accelpixInitialized = true;
    console.log('Accelpix initialized successfully');

    // Example: subscribe to popular instruments - change as required
    // Use correct instrument codes as per Accelpix docs
    await apidata.stream.subscribeAll(['NIFTY-1', 'BANKNIFTY-1']);
    console.log('Subscribed to initial symbols');

    // Register callbacks - adapt according to the exact apidata API
    apidata.callbacks.onTrade((trade) => {
      // trade is an object: { symbol, ltp, bid, ask, high, low, ch, chp, time... }
      // Broadcast to all connected Socket.IO clients
      io.emit('marketData', trade);
    });

    // you can listen to other callbacks (onQuote, onGreeks, etc.) if provided
    if (apidata.callbacks.onQuote) {
      apidata.callbacks.onQuote((quote) => {
        io.emit('quoteData', quote);
      });
    }

    // handle connection errors from apidata if they expose them
    if (apidata.onError) {
      apidata.onError((err) => {
        console.error('Accelpix error:', err);
      });
    }

  } catch (err) {
    accelpixInitAttempts += 1;
    console.error('Failed to initialize Accelpix', err);
    if (accelpixInitAttempts < MAX_INIT_RETRIES) {
      console.log('Retrying Accelpix init in 5s...');
      setTimeout(startAccelpix, 5000);
    } else {
      console.error('Max Accelpix init attempts reached');
    }
  }
}

/* --------------------------
   Example Trading + Wallet routes
   (Very basic; extend & secure for production)
   -------------------------- */
const { Wallet, Order, User } = db; // ensure these models exist, or create them (example below)

// Place order endpoint (simple flow):
// 1) Deduct estimated cost from wallet if buy
// 2) Create order row with status "pending"
// 3) Respond to client
app.post('/api/trade/place-order', async (req, res) => {
  try {
    const { userId, symbol, side, qty, price } = req.body;
    if (!userId || !symbol || !side || !qty) return res.status(400).json({ message: 'Missing fields' });

    const userWallet = await Wallet.findOne({ where: { userId } });
    if (!userWallet) return res.status(404).json({ message: 'Wallet not found' });

    // For buy, check balance
    const estimated = (price || 0) * qty;
    if (side === 'BUY' && userWallet.balance < estimated) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Deduct immediately for this example (in real world you'd reserve funds)
    if (side === 'BUY') {
      userWallet.balance -= estimated;
      await userWallet.save();
    }

    // Create order
    const order = await Order.create({
      userId,
      symbol,
      side,
      qty,
      price,
      status: 'PENDING'
    });

    // TODO: place actual trade with your broker/trading API here
    // Example: call an async function placeBrokerOrder(...) and then update order.status

    // Simulate immediate fill for demo (remove in production)
    
    setTimeout(async () => {
      order.status = 'FILLED';
      await order.save();

      // If SELL, credit proceeds
      if (side === 'SELL') {
        const proceeds = (price || 0) * qty;
        userWallet.balance += proceeds;
        await userWallet.save();
      }

      // notify client via socket
      io.emit('orderUpdate', { orderId: order.id, status: order.status });
    }, 2000);

    res.json({ message: 'Order placed', orderId: order.id });
  } catch (err) {
    console.error('place-order error', err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

/* --------------------------
   Start server & Accelpix
   -------------------------- */
const PORT = process.env.PORT || 5000;
const startServer = async () => {
  try {
    await db.sequelize.authenticate();
    console.log('MySQL Database connected successfully.');
    await db.sequelize.sync({ alter: true });
    console.log('All models were synchronized successfully.');

    // Start Accelpix streaming
    startAccelpix();

    server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

startServer();
