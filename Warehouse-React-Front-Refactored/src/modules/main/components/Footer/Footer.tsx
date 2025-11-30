import './Footer.scss'

export const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <div className="cat-footer">
      <div className="left">
        <strong>&copy;</strong> {year} National Disaster Risk Management Commision NDRMC
      </div>
    </div>
  )
}