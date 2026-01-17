import { useToast } from "@chakra-ui/react";
import { ActionFunction } from "../types/action.types";

type ToastStatus =
    | "info"
    | "warning"
    | "success"
    | "error"
    | "loading"
    | undefined;


/**
 * use this when you have an action (like deleting data) 
 * and want to automatically show the user feedback.
 * 
 * here, feedback is via chakra's toast api.
 * 
 * the action is wrapped in a function that returns `ActionResult` - an object 
 * indicating whether the action succeeded and what message to display.
 * 
 * this hook handles executing said action, showing the appropriate toast (success/error).
 * user can also specify toast status via `specificToastStatus` in the executeAction call.
 * in the event you want to do something after action succeeds (like navigate to home page),
 * provide a callback with `onActionSuccess`.
 * 
 * @param onActionSuccess - runs after successful action
 * @returns executeAction - function that takes your action and handles the rest
 * 
 * @example
 * const whatToDoIfActionSucceeds = () => dismissDialog();
 * const executeAction = useActionWithToast(whatToDoIfActionSucceeds);
 * 
 * const actionThatUserShouldBeAwareOf = async () => {
 *   await deleteSong(id);
 *   return { actionSucceeds: true, message: 'song deleted successfully' };
 * };
 * executeAction(actionThatUserShouldBeAwareOf);
 */
const useActionWithToast = (onActionSuccess?: () => void) => {
    const toast = useToast();

    const executeAction = async (
        actionFn: ActionFunction,
        specificToastStatus?: ToastStatus
    ) => {
        const { actionSucceeds, message } = await actionFn();

        const toastStatus =
            specificToastStatus || (actionSucceeds ? "success" : "error");

        toast({
            description: message,
            status: toastStatus,
            isClosable: true,
            position: "top",
            duration: 1000,
        });

        if (actionSucceeds && onActionSuccess) {
            onActionSuccess();
        }
    };

    return executeAction;
};

export default useActionWithToast;
