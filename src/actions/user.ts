import { ParamsFrom } from "actionhero";
import * as User from "../modules/user/user";
import { AuthenticatedAction } from "../classes/authenticatedAction";

export class AddUser extends AuthenticatedAction {
  name = "add-user";
  description = "route to add an new user";
  outputExample = {};
  authenticated = false;
  inputs = {
    name: { required: true },
    password: { required: true },
    email: { required: true },
  };

  async run({ params }: { params: ParamsFrom<AddUser> }) {
    console.log({ params });
    const users = await User.add(params.name, params.email, params.password);
    return { success: true, userId: users[0].id };
  }
}
