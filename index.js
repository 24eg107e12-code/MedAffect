export default function Home() {
  return (
    <div style={{fontFamily:'Arial',padding:40}}>
      <h1>MedAffect Prototype</h1>
      <p>AI-based drug risk prediction demo</p>

      <h2>Demo</h2>
      <ol>
        <li>Select Drug</li>
        <li>Enter Patient Details</li>
        <li>Run Prediction</li>
      </ol>

      <h3>Results</h3>
      <p>Liver Risk: <span style={{color:'red'}}>72%</span></p>
      <p>Kidney Risk: <span style={{color:'orange'}}>34%</span></p>
      <p>Heart Risk: <span style={{color:'green'}}>12%</span></p>

      <div style={{marginTop:40,padding:20,border:'1px solid #ccc'}}>
        <h3>Organ Visualization (Prototype)</h3>
        <p style={{color:'red'}}>Liver highlighted (High Risk)</p>
        <p style={{color:'orange'}}>Kidney highlighted (Moderate Risk)</p>
      </div>
    </div>
  )
}
