import { useState } from 'react'
import {
  Steps,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Card,
  Descriptions,
  Result,
  Typography
} from 'antd'
import dayjs from 'dayjs'

const { Option } = Select
const { TextArea } = Input

interface BookingFormData {
  billingCustomer?: string
  bookingType?: string
  references?: string
  customerSo?: string
  custRefs?: string
  commodity?: string
  shipperRequiredDate?: dayjs.Dayjs
  truckType?: string
  jobType?: string
  tripOrderFormat?: string
  remarks?: string
  fromCompany?: string
  toCompany?: string
  fromAddress?: string
  toAddress?: string
  uom?: string
  quantity?: string
  options?: string
  tripRemarks?: string
}

export function Welcome() {
  const [current, setCurrent] = useState(0)
  const [formData, setFormData] = useState<BookingFormData>({})
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [options, setOptions] = useState<Array<{ value: string; label: string }>>([])

  const steps = [
    { title: 'Booking Information' },
    { title: 'Job Information' },
    { title: 'Confirmation' }
  ]

  // Mock data
  const allCompanies = [
    { value: '0 - PNMB', label: '0 - PNMB' },
    { value: '1 - ABC Logistics', label: '1 - ABC Logistics' },
    { value: '2 - XYZ Transport', label: '2 - XYZ Transport' },
    { value: '3 - Global Shipping', label: '3 - Global Shipping' },
    { value: '4 - Swift Cargo', label: '4 - Swift Cargo' },
    { value: '5 - Metro Freight', label: '5 - Metro Freight' }
  ]

  const allDestinations = [
    { value: '0001 - SJKT BARATHY', label: '0001 - SJKT BARATHY' },
    { value: '0002 - Tech Solutions Sdn Bhd', label: '0002 - Tech Solutions Sdn Bhd' },
    { value: '0003 - Manufacturing Corp', label: '0003 - Manufacturing Corp' },
    { value: '0004 - Retail Enterprises', label: '0004 - Retail Enterprises' },
    { value: '0005 - Food & Beverage Co', label: '0005 - Food & Beverage Co' },
    { value: '0006 - Distribution Partners', label: '0006 - Distribution Partners' }
  ]

  const allAddresses = [
    { value: 'PNMB Logistics Sdn. Bhd.', label: 'PNMB Logistics Sdn. Bhd.' },
    { value: 'PNMB Warehouse - Johor Bahru', label: 'PNMB Warehouse - Johor Bahru' },
    { value: 'PNMB Warehouse - Penang', label: 'PNMB Warehouse - Penang' },
    { value: 'PNMB Warehouse - Kuching', label: 'PNMB Warehouse - Kuching' },
    { value: 'PNMB Distribution Center - KL', label: 'PNMB Distribution Center - KL' },
    { value: 'SJKT Barathy', label: 'SJKT Barathy' },
    { value: 'SJKT Barathy - Main Building', label: 'SJKT Barathy - Main Building' },
    { value: 'SJKT Barathy - Annex Building', label: 'SJKT Barathy - Annex Building' },
    { value: 'Customer Warehouse A', label: 'Customer Warehouse A' },
    { value: 'Customer Warehouse B', label: 'Customer Warehouse B' }
  ]

  const handleSearch = (value: string, dataSource: Array<{ value: string; label: string }>) => {
    setLoading(true)
    setOptions([])

    // Simulate API call with 3 second timeout
    setTimeout(() => {
      if (value) {
        const filtered = dataSource
          .filter((item) => item.label.toLowerCase().includes(value.toLowerCase()))
          .slice(0, 2) // Only show first 2 results
        setOptions(filtered)
      } else {
        setOptions(dataSource.slice(0, 2)) // Only show first 2 results
      }
      setLoading(false)
    }, 3000)
  }

  const next = async () => {
    try {
      const values = await form.validateFields()
      setFormData({ ...formData, ...values })
      setCurrent(current + 1)
      form.resetFields()
    } catch (error) {
      console.error('Validation failed:', error)
    }
  }

  const prev = () => {
    setCurrent(current - 1)
  }

  const handleSubmit = () => {
    setCurrent(current + 1)
  }

  const handleReset = () => {
    setFormData({})
    form.resetFields()
    setCurrent(0)
  }

  const renderBookingInformation = () => (
    <div className='mt-8'>
      <Form
        form={form}
        layout='vertical'
        initialValues={{
          billingCustomer: '120000000 - PERSONAL CUSTOMER',
          bookingType: 'LTL - Less than Truck Load',
          shipperRequiredDate: dayjs('2025-10-06 17:03', 'YYYY-MM-DD HH:mm')
        }}
      >
        <div className='grid grid-cols-2 gap-4'>
          <Form.Item
            label='Billing Customer :'
            name='billingCustomer'
            rules={[{ required: true, message: 'Please select billing customer' }]}
          >
            <Select placeholder='Select billing customer'>
              <Option value='120000000 - PERSONAL CUSTOMER'>120000000 - PERSONAL CUSTOMER</Option>
              <Option value='120000001 - BUSINESS CUSTOMER'>120000001 - BUSINESS CUSTOMER</Option>
            </Select>
          </Form.Item>

          <Form.Item label='References :' name='references'>
            <Input placeholder='Enter text' />
          </Form.Item>

          <Form.Item
            label='Booking Type :'
            name='bookingType'
            rules={[{ required: true, message: 'Please select booking type' }]}
          >
            <Select placeholder='Select booking type'>
              <Option value='LTL - Less than Truck Load'>LTL - Less than Truck Load</Option>
              <Option value='FTL - Full Truck Load'>FTL - Full Truck Load</Option>
            </Select>
          </Form.Item>

          <Form.Item label='Customer So :' name='customerSo'>
            <Input placeholder='Enter text' />
          </Form.Item>

          <div></div>

          <Form.Item label='Cust Refs :' name='custRefs'>
            <Input placeholder='Enter custRefs' />
          </Form.Item>

          <div></div>

          <Form.Item label='Commodity :' name='commodity'>
            <Input placeholder='Enter text' />
          </Form.Item>

          <div></div>

          <Form.Item
            label='Shipper Required Date :'
            name='shipperRequiredDate'
            rules={[{ required: true, message: 'Please select date' }]}
          >
            <DatePicker showTime format='DD/MM/YYYY HH:mm' className='w-full' />
          </Form.Item>

          <div></div>

          <Form.Item
            label='Truck Type :'
            name='truckType'
            rules={[{ required: true, message: 'Please select truck type' }]}
          >
            <Select placeholder='Select truck type'>
              <Option value='10-Footer'>10-Footer</Option>
              <Option value='14-Footer'>14-Footer</Option>
              <Option value='17-Footer'>17-Footer</Option>
              <Option value='20-Footer'>20-Footer</Option>
              <Option value='24-Footer'>24-Footer</Option>
              <Option value='40-Footer Container'>40-Footer Container</Option>
            </Select>
          </Form.Item>
        </div>

        <div className='flex justify-end gap-2 mt-6'>
          <Button type='primary' onClick={next}>
            Next
          </Button>
        </div>
      </Form>
    </div>
  )

  const renderJobInformation = () => (
    <div className='mt-8'>
      <div className='text-center mb-6'>
        <h3 className='text-lg font-semibold'>Total Jobs : 1</h3>
      </div>

      <Card title='Job #1' className='mb-6'>
        <Form
          form={form}
          layout='vertical'
          initialValues={{
            jobType: 'LTL',
            tripOrderFormat: 'Same Start'
          }}
        >
          <div className='grid grid-cols-2 gap-4 mb-6'>
            <Form.Item
              label='Job Type :'
              name='jobType'
              rules={[{ required: true, message: 'Please select job type' }]}
            >
              <Select>
                <Option value='LTL'>LTL</Option>
                <Option value='FTL'>FTL</Option>
              </Select>
            </Form.Item>

            <Form.Item label='Trip Order Format :' name='tripOrderFormat'>
              <Select>
                <Option value='Same Start'>Same Start</Option>
                <Option value='Different Start'>Different Start</Option>
              </Select>
            </Form.Item>
          </div>

          <Form.Item label='Remarks :' name='remarks'>
            <TextArea placeholder='Enter job remarks...' rows={2} />
          </Form.Item>

          <Card title='Trip #1' size='small' className='mb-4'>
            <div className='grid grid-cols-2 gap-4'>
              <Form.Item
                label='From Company :'
                name='fromCompany'
                rules={[{ required: true, message: 'Please select from company' }]}
              >
                <Select
                  showSearch
                  loading={loading}
                  filterOption={false}
                  onSearch={(value) => handleSearch(value, allCompanies)}
                  notFoundContent={loading ? 'Loading...' : 'No results found'}
                  placeholder='Search company...'
                  options={options}
                />
              </Form.Item>

              <Form.Item
                label='To Company :'
                name='toCompany'
                rules={[{ required: true, message: 'Please select to company' }]}
              >
                <Select
                  showSearch
                  loading={loading}
                  filterOption={false}
                  onSearch={(value) => handleSearch(value, allDestinations)}
                  notFoundContent={loading ? 'Loading...' : 'No results found'}
                  placeholder='Search company...'
                  options={options}
                />
              </Form.Item>

              <Form.Item
                label='From Address :'
                name='fromAddress'
                rules={[{ required: true, message: 'Please select from address' }]}
              >
                <Select
                  showSearch
                  loading={loading}
                  filterOption={false}
                  onSearch={(value) => handleSearch(value, allAddresses)}
                  notFoundContent={loading ? 'Loading...' : 'No results found'}
                  placeholder='Search address...'
                  options={options}
                />
              </Form.Item>

              <Form.Item
                label='To Address :'
                name='toAddress'
                rules={[{ required: true, message: 'Please select to address' }]}
              >
                <Select
                  showSearch
                  loading={loading}
                  filterOption={false}
                  onSearch={(value) => handleSearch(value, allAddresses)}
                  notFoundContent={loading ? 'Loading...' : 'No results found'}
                  placeholder='Search address...'
                  options={options}
                />
              </Form.Item>

              <Form.Item label='Uom :' name='uom'>
                <Input placeholder='Enter uom' />
              </Form.Item>

              <div></div>

              <Form.Item label='Quantity :' name='quantity'>
                <Input placeholder='Enter quantity' />
              </Form.Item>

              <div></div>

              <Form.Item label='Options :' name='options'>
                <Select placeholder='Enter undefined'>
                  <Option value='option1'>Option 1</Option>
                  <Option value='option2'>Option 2</Option>
                </Select>
              </Form.Item>

              <div></div>

              <Form.Item label='Remarks :' name='tripRemarks' className='col-span-2'>
                <TextArea placeholder='Enter trip #1 remarks...' rows={2} />
              </Form.Item>
            </div>
          </Card>
        </Form>
      </Card>

      <div className='flex justify-end gap-2 mt-6'>
        <Button onClick={prev}>Back</Button>
        <Button type='primary' onClick={next}>
          Next
        </Button>
      </div>
    </div>
  )

  const renderConfirmation = () => (
    <div className='mt-8'>
      <Card title='Booking Summary'>
        <Descriptions bordered column={2}>
          <Descriptions.Item label='Billing Customer'>
            {formData.billingCustomer || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='References'>{formData.references || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Booking Type'>
            {formData.bookingType || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='Customer So'>{formData.customerSo || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Cust Refs'>{formData.custRefs || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Commodity'>{formData.commodity || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Shipper Required Date'>
            {formData.shipperRequiredDate?.format('DD/MM/YYYY HH:mm') || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='Truck Type'>{formData.truckType || 'N/A'}</Descriptions.Item>
        </Descriptions>

        <Descriptions bordered column={2} className='mt-6' title='Job Information'>
          <Descriptions.Item label='Job Type'>{formData.jobType || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Trip Order Format'>
            {formData.tripOrderFormat || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='Remarks' span={2}>
            {formData.remarks || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='From Company'>
            {formData.fromCompany || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='To Company'>{formData.toCompany || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='From Address'>
            {formData.fromAddress || 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label='To Address'>{formData.toAddress || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='UOM'>{formData.uom || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Quantity'>{formData.quantity || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Options'>{formData.options || 'N/A'}</Descriptions.Item>
          <Descriptions.Item label='Trip Remarks' span={2}>
            {formData.tripRemarks || 'N/A'}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <div className='flex justify-end gap-2 mt-6'>
        <Button onClick={prev}>Back</Button>
        <Button type='primary' onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  )

  const renderSuccess = () => (
    <div className='mt-8'>
      <Result
        status='success'
        title='Booking Created Successfully!'
        subTitle='Your booking has been submitted and is being processed.'
        extra={[
          <Button type='primary' key='new' onClick={handleReset}>
            Create New Booking
          </Button>
        ]}
      />
    </div>
  )

  return (
    <main className='flex flex-col items-center justify-center pt-8 pb-4 px-4 max-w-7xl mx-auto'>
      <div className='w-full'>
        <div className='flex justify-between items-center mb-8'>
          <span className='text-3xl font-normal'>New Booking</span>
        </div>

        {current < 3 && <Steps current={current} items={steps} className='mb-8' />}

        {current === 0 && renderBookingInformation()}
        {current === 1 && renderJobInformation()}
        {current === 2 && renderConfirmation()}
        {current === 3 && renderSuccess()}
      </div>
    </main>
  )
}
