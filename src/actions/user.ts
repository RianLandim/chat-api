import { Action, ActionProcessor, ParamsFrom } from "actionhero";
import * as User from "../modules/user/user";
import { AuthenticatedAction } from "../classes/authenticatedAction";
import { ActionResponse } from "actionhero/dist/classes/action";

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
    const users = await User.add(params.name, params.email, params.password);
    return { success: true, userId: users[0].id };
  }
}

export class ListUsers extends AuthenticatedAction {
  name = "list-users";
  description = "route to list all registered users";
  authenticated = false;
  outputExample = {};

  async run(
    data: Partial<ActionProcessor<Action>>
  ): Promise<ActionResponse | void> {
    const users = await User.list();
    return { success: true, data: users };
  }
}
