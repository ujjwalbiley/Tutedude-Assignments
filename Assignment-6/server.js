const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = 3000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const route = url.pathname;

  // Serve CSS file
  if (route === '/style.css') {
    try {
      const cssPath = path.join(__dirname, 'public', 'style.css');
      const css = await fs.readFile(cssPath, 'utf8');

      res.writeHead(200, {
        'Content-Type': 'text/css; charset=utf-8',
      });

      return res.end(css);
    } catch (error) {
      res.writeHead(404, {
        'Content-Type': 'text/plain; charset=utf-8',
      });

      return res.end('CSS file not found');
    }
  }

  // Map routes to HTML files
  const pages = {
    '/home': 'home.html',
    '/about': 'about.html',
    '/contact': 'contact.html',
  };

  const fileName = pages[route];

  // Serve the requested HTML page
  if (fileName) {
    try {
      const filePath = path.join(__dirname, 'pages', fileName);
      const html = await fs.readFile(filePath, 'utf8');

      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
      });

      return res.end(html);
    } catch (error) {
      res.writeHead(500, {
        'Content-Type': 'text/plain; charset=utf-8',
      });

      return res.end('Error loading page');
    }
  }

  // Custom 404 page for invalid routes
  try {
    const notFoundPath = path.join(__dirname, 'pages', '404.html');
    const notFoundHtml = await fs.readFile(notFoundPath, 'utf8');

    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
    });

    return res.end(notFoundHtml);
  } catch (error) {
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
    });

    return res.end('<h1>404 - Page Not Found</h1>');
  }
});

// Start the server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});