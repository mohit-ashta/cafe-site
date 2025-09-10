export const Slide = ({ id, title }) => {
  return (
    <div
      className={` slide${id} d-flex align-items-center justify-content-center slider-wrapper`}
    >
      <h1 className="text-white fw-bold text-center w-75 mx-auto">{title}</h1>
    </div>
  );
};
