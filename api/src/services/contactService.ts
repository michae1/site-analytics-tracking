import { singleton } from "tsyringe";
import { IContactData } from "../controllers/contactController";
import {ContactsStorage} from "../storage/contacts-storage";

@singleton()
export class ContactService {
  constructor(private contactsStorage: ContactsStorage) {
  }
  public async save(data: IContactData) {
    await this.contactsStorage.store(data)
  }
  public async get() {
    return await this.contactsStorage.get()
  }
}
