import { Input } from 'antd';

const { TextArea } = Input;

export default function Bai2() {
  return (
    <div>
      <TextArea placeholder='Input co lon' autoSize={{minRows: 3, maxRows: 5}}/>
      <TextArea placeholder='Input co vua' autoSize={{minRows: 2, maxRows: 6}}/>
      <TextArea placeholder='Inpt co nho' autoSize/>
    </div>
  )
}
