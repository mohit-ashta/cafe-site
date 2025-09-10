import Image from 'next/image';

const NewsItem = ({ imageSrc, price, title, link, description }) => (
  <div className="col-12">
    <div className="single-news">
      <div className="news-head">
        <Image
          src={imageSrc}
          alt={title}
          width={200}
          height={300}
          layout="responsive"
        />
      </div>
      <div className="news-body">
        <div className="news-content">
          <div className="date">{price}</div>
          <h2>
            <a href={link}>{title}</a>
          </h2>
          <p className="text">{description}</p>
        </div>
      </div>
    </div>
  </div>
);

export default NewsItem;
