import React from "react";

const Layout = ({ children }) => {
  return (
    <div className="page-wrapper">
      <div className="page-container">
        <header className="page-header">
          <h1 className="page-title">
            GoDaddy <span className="title-highlight">GitHub</span> Repositories
          </h1>
          <p className="page-subtitle">
            Explore our open source projects and development tools
          </p>
        </header>

        <main>{children}</main>

        <footer className="page-footer">
          <p>Powered by GoDaddy Open Source</p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;
