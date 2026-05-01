import { FloppyDisk } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

import { getPost } from "@/database/postdb";

import { handlePostAction } from "@/actions/PostActions";

const ServerActionPage = () => {
  const posts = getPost();

  return (
    <div>
      <Form
        action={handlePostAction}
        className="flex w-96 flex-col gap-4 mx-auto my-8 border rounded-lg p-3 shadow-lg shadow-neutral-400"
      >
        <Fieldset>
          <Fieldset.Legend>Add Post</Fieldset.Legend>
          <Description>Create a new Post On your site</Description>
          <TextField isRequired name="title">
            <Label>Title</Label>
            <Input type="text" placeholder="Title" />
            <FieldError />
          </TextField>
          <TextField isRequired name="description">
            <Label>Description</Label>
            <Input type="text" placeholder="Description" />
            <FieldError />
          </TextField>
          <Fieldset.Actions>
            <Button type="submit">
              <FloppyDisk />
              Save Changes
            </Button>
            <Button type="reset">Cancel</Button>
          </Fieldset.Actions>
        </Fieldset>
      </Form>

      <h2>This is server action page</h2>

      <div className="grid grid-cols-3 gap-4 container mx-auto p-10">
        {posts.map((post) => (
          <div key={post.id} className="border p-4 rounded-lg">
            <h1 className="text-xl font-bold">{post.title}</h1>
            <p>{post.description} </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServerActionPage;
