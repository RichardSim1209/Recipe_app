import React from 'react'

function About() {
  return (
    <div className="flex flex-col items-center justify-center h-screen px-4 md:px-8 lg:px-16">
      <h1 className="text-4xl font-bold tracking-wide text-center mb-8">About Recipe App</h1>
      <p className="text-lg text-center mb-8">
        Recipe App is a free, open-source recipe book application built with React, Tailwind CSS, and Vite.
      </p>
      <p className="text-lg text-center mb-8">
        The app is fully responsive and works great on desktop, tablet and mobile devices.
      </p>
      <p className="text-lg text-center">
        You can search for a nourishing recipe with ingredients. You can also view the nutritional information of each recipe.
      </p>
    </div>
  )
}

export default About
