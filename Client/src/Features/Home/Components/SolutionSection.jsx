import React from "react";
import { peopleImg } from "@/Assets";
import { FeatureSteps } from "@/Components/ui/feature-section";
import { solutionSteps } from "..";

const SolutionSection = () => {
	return (
		<section id="solution" className="relative min-h-[75vh] py-10 flex flex-col items-center justify-center overflow-hidden mb-4">
			{/* Background Image Overlay */}
			<div
				className="absolute inset-0 w-full h-full"
				style={{
					backgroundImage: `url(${peopleImg})`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
					opacity: 1,
					zIndex: 0,
				}}
			/>
			<div className="relative text-center mx-auto z-10 px-8 w-full">
				<h2 className="bebas-neue text-7xl tracking-wider">
					How Trajectory
					<span className="inline-block align-middle bg-black text-white p-2">
						Solves
					</span>
					the Problem
				</h2>
				<div className="p-8 w-full mt-6">
					<FeatureSteps
						features={solutionSteps}
						className="p-0 text-black rounded-3xl"
						imageHeight="h-[240px]"
					/>
				</div>
			</div>
		</section>
	);
};

export default SolutionSection;