interface ErrorMessageProps {
    message: string;
    onRetry?: () => void;
}

function ErrorMessage({ message, onRetry}: ErrorMessageProps) {
    return (
        <div role="alert">
            <p>{message}</p>
            {onRetry && (
                <button type="button" onClick={onRetry}>
                    Try again
                </button>
            )}
            
        </div>
    )
}

export default ErrorMessage;