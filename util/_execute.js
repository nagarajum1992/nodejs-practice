const db = require("../util/database");

const executeQuery = (...args) => {
  const executor =
    typeof db.execute === "function" ? db.execute.bind(db) : db.query.bind(db);

  return new Promise((resolve, reject) => {
    const callback = (err, result) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(result);
    };

    try {
      const result = executor(...args, callback);

      if (result && typeof result.then === "function") {
        result.then(resolve).catch(reject);
      }
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = executeQuery;
