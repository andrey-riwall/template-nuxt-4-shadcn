import { JsonDTO } from './Dto';

interface PayloadExample {
  username: string | null;
  password: string | null;
} 

class ExampleDTO extends JsonDTO<PayloadExample> implements PayloadExample {
  public username: string | null = null;
  public password: string | null = null;
}

export { ExampleDTO };
