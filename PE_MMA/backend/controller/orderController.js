import Order from "../models/Order.js";

// create order (checkout)
export const createOrder = async (req, res) => {

  try {

    const { items, total } = req.body;

    const order = new Order({
      items,
      total
    });

    await order.save();

    res.json(order);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

// get orders (revenue)
export const getOrders = async (req, res) => {

  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};