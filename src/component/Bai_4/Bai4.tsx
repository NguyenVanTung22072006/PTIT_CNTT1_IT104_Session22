import Dropdown from 'react-bootstrap/Dropdown';

export default function Bai4() {
  return (
    <div>
      <Dropdown>
        <Dropdown.Toggle variant="success" id="dropdown-basic">Nguyen Van Tung</Dropdown.Toggle>
        <Dropdown.Menu>
          <Dropdown.Item href="#/action-1">Cai Dat </Dropdown.Item>
          <Dropdown.Item href="#/action-2">Doi Mat Khau</Dropdown.Item>
          <Dropdown.Item href="#/action-3">Dang Xuat</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  )
}
