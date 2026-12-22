import { toast } from "sonner";

/**
 * Runs an API call and reports the outcome with a toast.
 * Returns true on success so the caller can navigate or refresh.
 */
export async function runAction(action, successMessage) {
  try {
    await action();
    if (successMessage) toast.success(successMessage);
    return true;
  } catch (error) {
    toast.error(error.message || "Something went wrong");
    return false;
  }
}
