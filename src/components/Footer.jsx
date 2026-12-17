function Footer() {
  return (
    <footer className="bg-navy text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold mb-2">Kiran Naik</h3>
          <p className="text-blue-accent/80">Aspiring Data Analyst | MIS & Operations Fresher</p>
        </div>
        <div className="flex justify-center gap-8 mb-8">
          <a href="https://github.com/CodeWithKiran056" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" aria-label="GitHub">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07-3.633 17.7-3.633 17.7C-3.069 16.85-2.5 16.85-2.5 16.85C-2.25 16.5-1.58 15.25-1.58 15.25C-1.9 13.4-2.4 12.3-2.4 12.3C-3.9 10.7-3 7.5-3 7.5C-3 7.5-2.2 5.1.8 4.4c.5-.13.99-.3 1.5-.35.6-.24 1.3-.3 2.1-.28 1.2-.08 2.4.1 2.4.1 1.8 1.2 2.7 1.8 2.7 1.8C10.6 7.3 12 8.3 12 8.3c1.2 0 2.2-.9 2.2-.9s.4-1.1.6-1.5c-1-.4-2.1-.7-3.2-.7-2.5 0-4.6 1.9-4.6 4.3 0 .35.1.65.2.9c.9.9 1.9 1.4 3.1 1.4 1.4 0 2.5-.5 3.2-1.3.4-.4.6-1 .6-1.5 0-.3-.1-.6-.2-.8C11.2 4.8 10.6 4 10.6 4c-.2-.2-.5-.4-.9-.7-.3-.4-.7-1.2-.3-1.7.2-.5.5-1 1-1.2 1.2-.2 2.3-.4 3.5-.4 1.2 0 2.3.2 3.5.4.5.2.8.7 1 1.2.4.5.3 1.3.2 1.7l-.01.1c-.1.3-.1.6-.2.8 0 .5.3 1.1.6 1.5 1 .8 2.1 1.3 3.2 1.3 1.2 0 2.2-.5 3.1-1.4.1-.2.2-.5.2-.9 0-2.4-2.1-4.3-4.6-4.3-1.1 0-2.1.4-3.2.7-.4.5-.6 1-.6 1.5 0 .4.1.8.3 1.2s.5 1 1 1c1 .2 2 .3 3.1.3 1.1 0 2.1-.1 3.1-.3.5-.2 1-.5 1-1 0-.5-.3-1-.6-1.3-.1-.1-.2-.3-.3-.4C19 5.4 18.2 7 18.2 7c.5.7.9 1.4.9 2 0 1.1-.1 2.2-.2 3.3-.2.7-.3 1.3-.3 2.1 0 .32.22.69.82.577 4.765-1.585 8.205-6.083 8.205-11.385 0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/kiran-naik-ba6789446/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" aria-label="LinkedIn">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
          </a>
        </div>
        <p className="text-center text-gray-400 text-sm">
          &copy; 2026 Kiran Naik. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;