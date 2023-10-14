import { singleton } from "tsyringe";
import { IContactData } from "../controllers/contactController";

@singleton()
export class ContactService {
  public async save(data: IContactData) {
    console.log('saved', data)
  }
}
