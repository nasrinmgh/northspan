/* Northspan Commercial - localStorage helpers */
window.NorthspanStore = (function () {
  var PREFIX = "northspan_";

  function key(name) {
    return PREFIX + name;
  }

  function read(name, fallback) {
    try {
      var raw = localStorage.getItem(key(name));
      if (raw == null) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function write(name, value) {
    localStorage.setItem(key(name), JSON.stringify(value));
  }

  function remove(name) {
    localStorage.removeItem(key(name));
  }

  function push(name, item) {
    var list = read(name, []);
    list.unshift(item);
    write(name, list);
    return list;
  }

  function resetDemo() {
    Object.keys(localStorage).forEach(function (k) {
      if (k.indexOf(PREFIX) === 0) {
        localStorage.removeItem(k);
      }
    });
  }

  function getSession() {
    return read("session", null);
  }

  function setSession(session) {
    write("session", session);
  }

  function clearSession() {
    remove("session");
  }

  function getBids() {
    return read("bids", []);
  }

  function getRfis() {
    return read("rfis", []);
  }

  function getSiteWalks() {
    return read("site_walks", []);
  }

  function getMessages() {
    return read("messages", []);
  }

  function getSafetyAcks() {
    return read("safety_acks", []);
  }

  function ticketId(prefix) {
    var n = Math.floor(1000 + Math.random() * 9000);
    var d = new Date();
    var y = String(d.getFullYear()).slice(2);
    var m = String(d.getMonth() + 1).padStart(2, "0");
    return prefix + "-" + y + m + "-" + n;
  }

  return {
    PREFIX: PREFIX,
    key: key,
    read: read,
    write: write,
    remove: remove,
    push: push,
    resetDemo: resetDemo,
    getSession: getSession,
    setSession: setSession,
    clearSession: clearSession,
    getBids: getBids,
    getRfis: getRfis,
    getSiteWalks: getSiteWalks,
    getMessages: getMessages,
    getSafetyAcks: getSafetyAcks,
    ticketId: ticketId
  };
})();
