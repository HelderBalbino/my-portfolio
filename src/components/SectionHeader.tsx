export const SectionHeader = ({
	id,
	title,
	eyebrow,
	description,
}: {
	id?: string;
	title: string;
	eyebrow: string;
	description: string;
}) => {
	return (
		<>
			<p className='mx-auto w-fit bg-gradient-to-r from-emerald-300 to-sky-400 bg-clip-text text-center font-semibold uppercase tracking-widest text-transparent'>
				{eyebrow}
			</p>
			<h2
				id={id}
				className='mt-4 text-center font-serif text-3xl md:text-5xl'
			>
				{title}
			</h2>
			<p className='mx-auto mt-4 max-w-xl text-center text-white/70 md:text-lg'>
				{description}
			</p>
		</>
	);
};
