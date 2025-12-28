const HomePage = () => {
  return (
    <div className="min-h-screen bg-zublo-bg">
      <div className="container mx-auto px-8 py-16">
        <h1 
          className="text-4xl font-bold text-zublo-navy mb-8"
          style={{
            fontFamily: "'Kamerik 105', sans-serif"
          }}
        >
          Welcome to Zublo
        </h1>
        <p className="text-lg text-zublo-navy opacity-80">
          This is the main homepage. Content will be added here.
        </p>
      </div>
    </div>
  )
}

export default HomePage

