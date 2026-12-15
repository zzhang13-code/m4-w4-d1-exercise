const mongoose = require('mongoose');

mongoose.set("strictQuery", true);
mongoose.connect('mongodb://localhost:27017/test'); //OR
//mongoose.connect('mongodb://127.0.0.1:27017/test');

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', function() {
  const catSchema = new mongoose.Schema({ name: String });
  catSchema.methods.speak = function() {
    return `Meow name is ${this.name}`;
  };

  const Cat = mongoose.model('Cat', catSchema);
  const fluffy = new Cat({ name: 'fluffy' });
  console.log(fluffy.speak());
  mongoose.disconnect();
});


