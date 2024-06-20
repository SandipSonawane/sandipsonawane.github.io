import { useContext } from 'react';
import SingleProjectContext from '../../context/SingleProjectContext';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

const ProjectInfo = () => {
	const { singleProjectData } = useContext(SingleProjectContext);

	return (
		<div className="block sm:flex gap-0 sm:gap-10 mt-12">
			<div className="w-full sm:w-1/4 text-left">

				{/* Single project objectives
				<div className="mb-7">
					<p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
						{singleProjectData.ProjectInfo.ObjectivesHeading}
					</p>
					<p className="font-general-regular text-primary-dark dark:text-ternary-light">
						{singleProjectData.ProjectInfo.ObjectivesDetails}
					</p>
				</div> */}



				{/* show content using detail.headings */}
				<div className='mb-7 hidden sm:block'>
					<p className="font-general-regular text-2xl font-semibold text-ternary-dark dark:text-ternary-light mb-2">
						Content
					</p>

				{singleProjectData.ProjectInfo.ProjectDetails.map((detail) => {
					return (
						<div key={detail.id}>
							{detail.heading && <hr />}
							<h3 className="font-general-regular text-sm text-ternary-dark dark:text-ternary-light m-2">
								{detail.heading}
							</h3>
						</div>
						
					);
				})}
				</div>

				
			</div>

			{/*  Single project right section */}
			<div className="w-full sm:w-2/3 text-left mt-10 sm:mt-0">

				{singleProjectData.ProjectInfo.ProjectDetails.map((details) => {
					return (
						<div key={details.id}>
							<h3 className="text-evr-500 font-general-regular text-primary-dark dark:text-primary-light text-xl font-bold mb-4">
								{details.heading}
							</h3>

							{details.image && (
								<img
									src={details.image}
									alt={details.heading}
									className="w-full block mx-auto rounded-md mb-5 shadow-lg"
								/>
							)}

							{details.quote && (
								<blockquote className="mb-4 p-4 italic border-l-4 bg-evr-100 text-evr-500 border-evr-400 quote">
									<p className="mb-2">{details.quote}</p>
								</blockquote>
							)}

							{details.code && (
								<SyntaxHighlighter language={details.code.language}>
									{details.code.code}
								</SyntaxHighlighter>
							)}

							<p className="text-evr-500 font-general-regular mb-7 text-lg text-ternary-dark dark:text-ternary-light">
								{details.details}
							</p>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default ProjectInfo;
