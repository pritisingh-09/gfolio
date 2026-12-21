import React from "react";
import Head from "next/head";
import { AwardsContent } from "../data/awardsContent";
import Header from "../components/header";
import Footer from "../components/footer";
import FilterMenu from "../components/filtermenu";

const AwardsPage = () => {
  return (
    <div className="main">
      <Head>
        <title>Awards & Certificates | Priti Singh</title>
        <meta name="description" content="Certificates and awards." />
        <meta property="og:title" content="Awards & Certificates | Priti Singh" />
        <meta property="og:description" content="Certificates and awards." />
        <meta property="og:type" content="website" />
      </Head>
      <h1 className="visually-hidden">Awards & Certificates</h1>
      <Header />
      <FilterMenu />
      <div className="all-results-container blogpage-container">
        <p className="result-count">About {AwardsContent.length} results</p>
        <div className="blog-content">
          {AwardsContent.map((item, index) => (
            <a href={item.link} className="blog-card" key={index} target="_blank" rel="noopener noreferrer">
              <div className="blog-text-container">
                <div className="category">
                  <p> {`${item.category}`} </p>
                </div>
                <h3>{`${item.name}`}</h3>
                <p className="blog-excerpt">{`${item.excerpt}`}</p>
                <p className="blog-date">{`${item.date}`}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AwardsPage;
