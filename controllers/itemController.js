exports.itemList = (req,res) => res.send("TODO: item list");
exports.itemDetail = (req,res) => res.send(` TODO: item ${req.params.id}`);
exports.itemCreateGet = (req,res) => res.send("TODO: item create form");
exports.itemCreatePost = (req,res) => res.send("TODO: create item");
exports.itemUpdateGet = (req,res) => res.send(`TODO: edit item ${req.params.id}`);
exports.itemUpdatePost = (req, res) => res.send(`TODO: update item ${req.params.id}`);
exports.itemDeletePost = (req, res) => res.send(`TODO: delete item ${req.params.id}`);