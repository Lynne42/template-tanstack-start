import { useEffect, useState } from "react";
import { useStore } from '@tanstack/react-store';

import { Button } from "@/components/ui/button"
import {
    Field,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { postStore } from '@/stores/post'

type Props = {
    handleSubmit: (values: { userId: string }) => void;
    userId: string;
}
export default function PostSearch({
    handleSubmit,
    userId,
}: Props) {
    const postState = useStore(postStore);
    const [nowUserId, setNowUserId] = useState(userId);

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        postStore.setState((state) => ({
            ...state,
            postId: Number(e.target.value) || null,
        }));
    }
    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleSubmit({ userId: nowUserId });
    }
    const onCancel = () => {
        setNowUserId('');
        handleSubmit({ userId: '' });
    }
    useEffect(() => {
        setNowUserId(userId);
    }, [userId])

    return (
        <div className="w-full max-w-md">
            <form onSubmit={onSubmit}>
                <FieldGroup>
                    <FieldSet>
                        <Field orientation="horizontal">
                            <FieldLabel htmlFor="userId">
                                userId
                            </FieldLabel>
                            <Input
                                value={postState.postId}
                                onChange={onInputChange}
                                id="userId"
                                placeholder="userId"
                            />
                            <Button type="submit">Submit</Button>
                            <Button variant="outline" type="button"
                                onClick={onCancel}>
                                Cancel
                            </Button>
                        </Field>
                    </FieldSet>
                </FieldGroup>
            </form>
        </div>
    )
}
