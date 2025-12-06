const mongoose = require("mongoose");
const Chat = require("./models/chat");

main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allchats = [
   { from: "Alice", to: "Bob", msg: "Hello Bob!", created_at: new Date() },
    { from: "Bob", to: "Alice", msg: "Hi Alice!", created_at: new Date() },
    { from: "Charlie", to: "Alice", msg: "How are you?", created_at: new Date() },
    { from: "Alice", to: "Charlie", msg: "I’m good, thanks!", created_at: new Date() },
    { from: "David", to: "Eve", msg: "Meeting at 5?", created_at: new Date() },
    { from: "Eve", to: "David", msg: "Yes, confirmed.", created_at: new Date() },
    { from: "Frank", to: "Bob", msg: "Check your email.", created_at: new Date() },
    { from: "Grace", to: "Alice", msg: "Can you help me with code?", created_at: new Date() },
   { from: "Alice", to: "Grace", msg: "Sure, send me the file.", created_at: new Date() },
   { from: "Heidi", to: "Charlie", msg: "Happy Birthday!", created_at: new Date() }
];

Chat.insertMany(allchats);