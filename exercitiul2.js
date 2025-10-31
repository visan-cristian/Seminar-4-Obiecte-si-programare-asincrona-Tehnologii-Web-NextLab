class Software {
  constructor(name) {
    this.name = name;
  }

  run() {
    console.log(`${this.name} is running`);
  }
}

class BrowserPlugin {
  constructor(name) {
    this.name = name;
  }

  activate() {
    console.log(`Plugin "${this.name}" is activated`);
  }
}

class Browser extends Software {
  constructor(name) {
    super(name);
    this.plugins = [];
  }

  installPlugin(plugin) {
    this.plugins.push(plugin);
    console.log(`Plugin "${plugin.name}" installed in ${this.name}`);
  }

  runPlugins() {
    console.log(`${this.name} is activating all plugins...`);
    this.plugins.forEach((p) => p.activate());
  }
}

const s0 = new Software("Generic Software");
s0.run();

const chrome = new Browser("Chrome");
chrome.run();

const adblock = new BrowserPlugin("AdBlock");
const darkmode = new BrowserPlugin("Dark Mode");

chrome.installPlugin(adblock);
chrome.installPlugin(darkmode);

chrome.runPlugins();

Software.prototype.update = function () {
  console.log(`${this.name} is updating...`);
};

chrome.update();
