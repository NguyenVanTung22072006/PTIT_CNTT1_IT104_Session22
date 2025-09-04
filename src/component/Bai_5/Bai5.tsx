import Alert from 'react-bootstrap/Alert';

export default function Bai5() {
  return (
    <>
    {[
      'success'
    ].map((variant) => (
      <Alert key={variant} variant={variant}>
        Them tai khoan thanh cong
      </Alert>
    ))}
    {[
      'danger'
    ].map((variant) => (
      <Alert key={variant} variant={variant}>
        Them moi tai khoan that bai
      </Alert>
    ))}
    {[
      'warning'
    ].map((variant) => (
      <Alert key={variant} variant={variant}>
        Ten khong duoc de trong
      </Alert>
    ))}
    </>
  )
}
