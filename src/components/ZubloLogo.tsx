const ZubloLogo = ({ className = "" }: { className?: string }) => {
  // Use the actual logo image file
  // Place your logo file in the public folder as: zublo-logo.svg, zublo-logo.png, or zublo-logo.jpg
  const logoImagePath = "/zublo-logo.svg"
  
  return (
    <img
      src={logoImagePath}
      alt="Zublo logo"
      className={className}
      style={{ height: 'auto', width: 'auto' }}
    />
  )
}

export default ZubloLogo

