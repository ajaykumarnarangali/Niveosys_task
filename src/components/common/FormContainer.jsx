
const FormContainer = ({ title, onSubmit, children, maxWidth = '' }) => {
  return (
    <form
      onSubmit={onSubmit}
      className={`p-4 border rounded md:border-slate-500 w-full ${maxWidth ? `max-w-[${maxWidth}]` : 'max-w-3xl'} bg-white flex flex-col gap-4`}
    >
      {title && <h2 className="text-lg text-center font-bold">{title}</h2>}
      {children}
    </form>
  );
};

export default FormContainer;
