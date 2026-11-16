const AuthFeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
      <div className="w-8 h-8 rounded bg-[#e2e7ff] flex items-center justify-center text-[#3525cd] mb-2">
        <Icon size={18} />
      </div>

      <div className="font-semibold text-base">{title}</div>

      <p className="text-sm leading-5 text-[#464555] mt-1">{description}</p>
    </div>
  );
};

export default AuthFeatureCard;