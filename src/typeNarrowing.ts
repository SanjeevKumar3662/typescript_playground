class KulhadChai {
  serve() {
    return `Serving Kulhad Chai`;
  }
}
class Cutting {
  serve() {
    return `Serving Kulhad Chai`;
  }
}

function serve(chai: KulhadChai | Cutting) {
  if (chai instanceof KulhadChai) {
    return chai.serve();
  }
}

type ChaiOrder = {
  type: string;
  sugar: number;
};

function isChaiOrder(obj: any): obj is ChaiOrder {
  return (
    typeof obj === "object" &&
    obj !== null &&
    typeof obj.type === "string" &&
    typeof obj.sugar === "number"
  );
}

function serveOrder(item: ChaiOrder | string) {
  if (isChaiOrder(item)) {
    return `Serving ${item.type} with ${item.sugar}`;
  }
  return `Serving curstom chai : ${item}`;
}

type MasalaChai = { type: "masala"; spicelevel: number };
type GingerChai = { type: "ginger"; spicelevel: number };
type ElaichiChai = { type: "elaichi"; spicelevel: number };

type Chai = MasalaChai | GingerChai | ElaichiChai;

function MakeChai(order: Chai) {
  switch (order.type) {
    case "masala":
      return "Masala Chai";
      break;
    case "elaichi":
      return "Elichi Chai";
      break;
    case "ginger":
      return "Ginger Chai";
      break;
  }
}
