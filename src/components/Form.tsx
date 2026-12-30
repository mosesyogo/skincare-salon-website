const Form = () => {
  return (
    <form className="flex flex-col gap-4 xl:gap-3">
      <input
        type="text"
        name="name"
        aria-label="Full name"
        className="input xl:h-[42px]!"
        placeholder="Full name"
      />
      <input
        type="email"
        name="email"
        aria-label="Email address"
        className="input xl:h-[42px]!"
        placeholder="Email address"
      />
      <input
        type="tel"
        name="phone"
        aria-label="Phone number"
        className="input xl:h-[42px]!"
        placeholder="Phone number"
      />
      <textarea
        name="message"
        aria-label="Your message"
        className="textarea mb-2 xl:mb-0 xl:h-[72px]!"
        placeholder="Your message"
      />
      <button type="submit" className="btn self-start xl:h-[46px]!">
        Send message
      </button>
    </form>
  );
};

export default Form;