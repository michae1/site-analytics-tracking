import { singleton } from "tsyringe";
import { IContactData } from "../controllers/contactController";
import {ContactsStorage} from "../storage/contacts-storage";

@singleton()
export class ContactService {
  constructor(private contactsStorage: ContactsStorage) {
  }
  public async save(data: IContactData) {
    console.log('saved', data)
    await this.contactsStorage.store(data)
  }
}
