import Image from "next/image";
import React from "react";
import { IoPricetagSharp } from "react-icons/io5";
import NewsItem from "../../newsItems";
import { newsData } from "@/constants/newsItemData";
import { PrimaryButton } from "@/components/atoms/primary-button";

export const Trending = () => {
  return (
    <section className="blog section my-5" id="blog">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-title">
              <h2>
                Explore the fascinating history of coffee, from its origins in
                Ethiopia to its global popularity today.
              </h2>
              <IoPricetagSharp size={33} />
              <p>
                Stay informed with our blog, featuring articles on coffee
                recipes, brewing tips, health benefits, and industry news.
              </p>
            </div>
          </div>
        </div>
        <div className="row mt-5 blog-card-grid d-grid">
          {newsData.map((newsItem, index) => (
            <NewsItem
              key={index}
              imageSrc={newsItem.imageSrc}
              price={newsItem.price}
              title={newsItem.title}
              link={newsItem.link}
              description={newsItem.description}
            />
          ))}
        </div>
        <div className="text-center mt-5">
          <PrimaryButton title={"Load More"} />
        </div>
      </div>
    </section>
  );
};
