type LikeButtonProps = {
    onClick: () => void;
    children: React.ReactNode
}


// export default function LikeButton(props) {
// const onButtonClick = props.onClickHandler;
// return <button onClick={onButtonClick}>{props.children}</button>
// }

export default function LikeButton({onClick, children}: LikeButtonProps) {
    return (
        <button onClick={onClick}>{children}</button>
    )
}