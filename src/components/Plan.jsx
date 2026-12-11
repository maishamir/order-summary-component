import musicIcon from "../assets/icon-music.svg";

function Plan() {
  return (
    <section className="plan flex items-center justify-between p-6 bg-blue-50 rounded-xl">
      <div className="plan__content flex gap-4 items-center">
        <img src={musicIcon} alt="" />
        <div className="plan__details flex flex-col">
          <h3 className="plan__label tp3-black text-blue-950">Annual Plan</h3>
          <p className="plan__cost text-gray-600 tp3-med">$59.99/year</p>
        </div>
      </div>
      <button className="plan__button cursor-pointer hover:text-purple-500 tp3-bold text-blue-700">Change</button>
    </section>
  );
}

export default Plan;
