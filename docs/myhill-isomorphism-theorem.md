# Myhill 동형 정리

# 개요

**Myhill 동형 정리(Myhill isomorphism theorem)** 는 자연수의 두 부분집합 $A$, $B$ 가 서로에게 일대일 환원되면, 둘 사이에 소속을 그대로 옮기는 계산 가능한 전단사가 있다는 정리다. 짝수 집합에서 $3$ 의 배수 집합으로, $3$ 의 배수 집합에서 짝수 집합으로 소속을 지키는 단사 함수를 각각 하나씩 만들기는 쉽다. 그런데 두 집합을 계산 이론에서 같은 것으로 보려면 두 단사 함수가 아니라 전단사 하나가 필요하다. 정리는 두 단사 함수에서 그런 전단사를 계산 절차로 만들어 준다. [기수](cardinality.md)의 Cantor–Schröder–Bernstein 정리를 계산 가능한 판으로 옮긴 것이다.[^1]

# 직관

짝수 집합을 $A$, $3$ 의 배수 집합을 $B$ 라 하자. 다음 두 함수는 단사이고 소속을 지킨다.

$$
f(x)=\begin{cases}3x & x\text{ 가 짝수}\cr 3x+1 & x\text{ 가 홀수}\end{cases}\qquad
g(y)=\begin{cases}2y & y\text{ 가 }3\text{ 의 배수}\cr 2y+1 & \text{그 밖}\end{cases}
$$

$x$ 가 짝수이면 $f(x)=3x$ 는 $3$ 의 배수이고, $x$ 가 홀수이면 $3x+1$ 은 $3$ 의 배수가 아니다. 그래서 $x\in A\iff f(x)\in B$ 다. 같은 방식으로 $y\in B\iff g(y)\in A$ 다. 그러나 $f$ 도 $g$ 도 전사가 아니다. $f$ 의 상에는 $3x+2$ 꼴의 수가 없다.

두 집합 사이를 오가는 전단사를 원하면 Cantor–Schröder–Bernstein 정리의 증명이 떠오른다. 그 증명은 $f$ 와 $g$ 를 번갈아 따라가며 생기는 사슬마다 짝을 정한다. 사슬이 어디서 시작하는지 알아야 짝이 정해지는데, 시작점을 찾으려면 $g^{-1}$, $f^{-1}$ 을 끝없이 거슬러 올라가야 할 수 있다. 그래서 그 전단사는 계산 가능하지 않을 수 있다.[^1]

Myhill 의 방법은 사슬 전체를 보지 않는다. 아직 짝이 없는 가장 작은 수를 하나 잡고, 그 수에서 시작해 이미 정한 짝을 따라가다가 짝이 없는 상대를 처음 만나면 그것과 짝짓는다. 이 일을 두 쪽에서 번갈아 하면 모든 수가 언젠가 짝을 얻고, 한 수의 짝은 유한 번의 계산으로 정해진다.

# 정의

## 일대일 환원

$A,B\subseteq\mathbb N$ 이라 하자. 계산 가능한 전함수 $f$ 가 있어 모든 $x$ 에서 $x\in A\iff f(x)\in B$ 이면 $A$ 가 $B$ 로 다대일 환원(many-one reduction)된다고 하고 $A\le_m B$ 로 쓴다([정지 문제](halting-problem.md)). 이 $f$ 가 단사이면 **일대일 환원(one-one reduction)** 이라 하고 $A\le_1 B$ 로 쓴다.[^2]

직관 절의 $f$ 는 $A\le_1 B$ 를, $g$ 는 $B\le_1 A$ 를 보인다. $A\le_1 B$ 이고 $B\le_1 A$ 이면 $A$ 와 $B$ 를 **일대일 동치(one-one equivalent)** 라 하고 $A\equiv_1 B$ 로 쓴다.

## 계산 가능한 동형

계산 가능한 전단사 $h\colon\mathbb N\to\mathbb N$ 가 있어 모든 $x$ 에서 $x\in A\iff h(x)\in B$ 이면, $A$ 와 $B$ 를 **계산 가능하게 동형(computably isomorphic)** 이라 하고 $A\equiv B$ 로 쓴다. 재귀적으로 동형(recursively isomorphic)이라고도 한다.[^3] 이때 $h$ 는 $A$ 를 $B$ 위로 보낸다.

예를 들어 짝수 집합과 $3$ 의 배수 집합은 계산 가능하게 동형이다. 짝수를 차례로 $3$ 의 배수에, 홀수를 차례로 $3$ 의 배수가 아닌 수에 보내면 된다. 곧 $h(2k)=3k$ 이고, $h(2k+1)$ 은 $3$ 의 배수가 아닌 수 가운데 $k$ 번째($0$ 번째부터)다.

# 성질

## 정리

정리. $A\equiv_1 B$ 이면 $A\equiv B$ 다. 거꾸로 $A\equiv B$ 이면 $h$ 와 $h^{-1}$ 이 일대일 환원이므로 $A\equiv_1 B$ 다.[^1]

## 증명

$f$ 와 $g$ 를 각각 $A\le_1 B$, $B\le_1 A$ 를 보이는 계산 가능한 단사 함수라 하자. 단계마다 유한한 부분 전단사 $h$ 를 늘려 간다. $h$ 의 정의역의 모든 $x$ 에서 늘 $x\in A\iff h(x)\in B$ 가 성립하게 한다.

짝수 단계에서는 $h$ 의 정의역에 없는 가장 작은 $x$ 를 잡는다. $y=f(x)$ 로 두고, $y$ 가 이미 $h$ 의 상에 있는 동안 $y$ 를 $f(h^{-1}(y))$ 로 바꾼다. 이 되풀이는 유한 번에 끝난다. 거쳐 가는 $h^{-1}(y)$ 들은 $h$ 의 정의역의 서로 다른 원소다. 같은 원소가 두 번 나오면 $f$ 가 단사이므로 더 앞에서도 같은 원소가 나오고, 거슬러 올라가면 $x$ 자신이 $h$ 의 정의역에 있어야 하기 때문이다. 정의역은 유한하므로 되풀이도 유한하다.

되풀이마다 소속이 이어진다. $x\in A\iff f(x)\in B$ 이고, $y=h(x')$ 이면 $y\in B\iff x'\in A\iff f(x')\in B$ 이기 때문이다. 그래서 끝에 얻은 $y$ 는 $h$ 의 상에 없고 $x\in A\iff y\in B$ 를 만족한다. $h(x)=y$ 를 더한다.

홀수 단계에서는 $h$ 의 상에 없는 가장 작은 $y$ 를 잡아, $g$ 와 $h$ 로 같은 일을 해 $h^{-1}(y)$ 를 정한다.

짝수 단계마다 정의역에, 홀수 단계마다 상에 새 원소가 하나씩 들어가므로 모든 자연수가 언젠가 정의역과 상에 들어간다. $h(x)$ 를 계산하려면 $x$ 가 정의역에 들어갈 때까지 이 과정을 돌리면 된다.[^1]

```typescript
// f: A ≤₁ B, g: B ≤₁ A 를 주는 계산 가능한 단사 함수
function myhill(f: (x: number) => number, g: (y: number) => number, target: number): number {
  const forward = new Map<number, number>();   // h
  const backward = new Map<number, number>();  // h⁻¹
  let step = 0;
  while (!forward.has(target)) {
    if (step % 2 === 0) {
      let x = 0;
      while (forward.has(x)) x++;
      let y = f(x);
      while (backward.has(y)) y = f(backward.get(y)!);
      forward.set(x, y);
      backward.set(y, x);
    } else {
      let y = 0;
      while (backward.has(y)) y++;
      let x = g(y);
      while (forward.has(x)) x = g(forward.get(x)!);
      forward.set(x, y);
      backward.set(y, x);
    }
    step++;
  }
  return forward.get(target)!;
}
```

## Cantor–Schröder–Bernstein 정리와 견주기

두 증명 모두 $f$ 와 $g$ 가 단사라서 사슬이 합쳐지지 않는다는 데 기댄다. Cantor–Schröder–Bernstein 정리의 증명은 사슬마다 한꺼번에 짝을 정하므로 짝을 정하려면 사슬 전체의 모양(한쪽 끝이 있는지, 양쪽으로 끝없는지, 돌아오는지)을 알아야 한다. Myhill 의 증명은 이미 정한 유한한 짝만 보고 다음 짝을 정하므로 계산 가능하다. 그 대신 Myhill 의 $h$ 는 소속을 지켜야 하므로, $f$ 와 $g$ 가 소속을 지킨다는 조건을 끝까지 함께 옮긴다.[^1]

# 활용

- 일대일 차수. $\equiv_1$ 의 동치류를 일대일 차수(1-degree)라 한다. 이 정리에 따라 일대일 차수는 계산 가능한 동형의 동치류와 같다.[^2] 그래서 일대일 환원으로 서로 오가는 집합들은 번호를 계산 가능하게 바꿔 붙인 같은 집합으로 볼 수 있다.
- 번호 매기기(numbering). 같은 대상들에 붙인 두 전체 번호 매기기가 서로 일대일 동치이면 계산 가능하게 동형이다. 계산 가능하게 동형인 번호 매기기는 그 대상들 위에 같은 계산 가능성 개념을 준다.[^3]
- 원 논문. Myhill 은 1955 년 논문 "Creative sets" 에서 이 정리를 냈다.[^4]

[^1]: Myhill isomorphism theorem, Wikipedia. https://en.wikipedia.org/wiki/Myhill_isomorphism_theorem
[^2]: Many-one reduction, Wikipedia. https://en.wikipedia.org/wiki/Many-one_reduction
[^3]: Computable isomorphism, Wikipedia. https://en.wikipedia.org/wiki/Computable_isomorphism
[^4]: J. Myhill, Creative sets, Zeitschrift für Mathematische Logik und Grundlagen der Mathematik 1 (1955), 97–108, DOI 10.1002/malq.19550010205.

# 연관 문서

## 선수지식

- [정지 문제](halting-problem.md)
- [기수](cardinality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #set_theory
