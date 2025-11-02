import loader from "../assets/loader.gif";
const Spinner = () => {
  return (
    <div className="d-flex align-items-center justify-content-center ">
      <img
        src={loader}
        alt="Page Loader"
        className="my-5"
        style={{ height: "2rem", width: "2rem" }}
      />
    </div>
  );
};

export default Spinner;
