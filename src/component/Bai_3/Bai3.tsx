import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

export default function Bai3() {
  return (
    <div className="flex">
      <Card style={{ width: '18rem'}}>
        <Card.Img variant="top" src="https://tse4.mm.bing.net/th/id/OIP.gIaBX_2Rbk4yJCjM3iAWtQHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" />
        <Card.Body>
          <Card.Title>MacBook Air 2018</Card.Title>
          <Card.Text>
          The reason i am selling the machine is because it is too much power for what i need
          </Card.Text>
          <div className="flex justify-around">
            <Button variant="primary">Xem chi tiet</Button>
            <p>30.000.000đ</p>
          </div>
        </Card.Body>
      </Card>
      <Card style={{ width: '18rem', marginLeft: 25}}>
        <Card.Img variant="top" src="https://tse4.mm.bing.net/th/id/OIP.gIaBX_2Rbk4yJCjM3iAWtQHaHa?r=0&cb=thfc1&rs=1&pid=ImgDetMain&o=7&rm=3" />
        <Card.Body>
          <Card.Title>MacBook Air 2019</Card.Title>
          <Card.Text>
          He reason i am selling the machine is because it is too much power for what i need
          </Card.Text>
          <div className="flex justify-around">
            <Button variant="primary">Xem chi tiet</Button>
            <p>30.000.000đ</p>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}
