/** Indian style mark: green dot for veg, red triangle for non-veg. */
export function Mark({ veg }: { veg: boolean }) {
  return (
    <span role="img" aria-label={veg ? "Vegetarian" : "Non-vegetarian"} title={veg ? "Veg" : "Non-veg"}
      className={`grid size-4 shrink-0 place-items-center border-2 bg-white ${veg ? "border-leaf" : "border-nonveg"}`}>
      <span className={veg ? "size-2 rounded-full bg-leaf" : "size-2 bg-nonveg [clip-path:polygon(50%_0,100%_100%,0_100%)]"} />
    </span>
  );
}
