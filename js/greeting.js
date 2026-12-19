'use strict';

function greeting(name) {
  return `Hello, ${name || 'there'}`;
}

module.exports = { greeting };
