import CustomerForm from '../components/CustomerForm';
import axios from 'axios';

export default function CreateCustomer() {
  const handleCreate = async (customerData: any) => {
    try {
      await axios.post('/api/customers', customerData);
      alert('Customer created!');
    } catch (error) {
      console.error('Error creating customer:', error);
    }
  };

  return (
  <div>
    <h1>Creating Customer</h1>
    <CustomerForm onSubmit={handleCreate} />
  </div>
);
}
