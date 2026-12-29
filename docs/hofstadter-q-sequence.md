# Hofstadter Q 수열

# 개요

**Hofstadter Q 수열(Hofstadter Q-sequence)** 은 $a(1)=a(2)=1$ 에서 시작해, 앞 두 항의 값만큼 거슬러 올라간 두 항을 더해 다음 항을 만드는 정수열이다[^1]. [Fibonacci 수](fibonacci-numbers.md)는 늘 바로 앞 두 항을 더하는데, 이 수열은 어느 항을 더할지를 앞의 값이 정한다. 규칙이 Fibonacci 수만큼 짧은데도 항이 들쭉날쭉 움직이고, 모든 $n$ 에서 항이 정해지는지조차 알려져 있지 않다[^1].

# 직관

$a(1)=a(2)=1$ 에서 몇 항을 계산해 본다. $n$ 번째 항은 $a(n-1)$ 칸과 $a(n-2)$ 칸만큼 거슬러 올라간 두 항의 합이다.

- $a(3)=a(3-a(2))+a(3-a(1))=a(2)+a(2)=2$
- $a(4)=a(4-a(3))+a(4-a(2))=a(2)+a(3)=3$
- $a(5)=a(5-a(4))+a(5-a(3))=a(2)+a(3)=3$
- $a(6)=a(6-a(5))+a(6-a(4))=a(3)+a(3)=4$
- $a(7)=a(7-a(6))+a(7-a(5))=a(3)+a(4)=5$
- $a(8)=a(8-a(7))+a(8-a(6))=a(3)+a(4)=5$

거슬러 올라가는 칸 수가 항마다 달라서, 큰 항이 나오면 다음에는 먼 과거의 작은 항을 더하게 된다. 그래서 수열이 오르기만 하지 않고 $a(15)=10$, $a(16)=9$ 처럼 내려가기도 한다.

다음 항을 정하려면 $n-a(n-1)\ge 1$ 이고 $n-a(n-2)\ge 1$ 이어야 한다. 어느 항이 $a(n-1)\ge n$ 처럼 너무 커지면 거슬러 올라갈 항이 없어 수열이 거기서 끊긴다. 이런 일이 일어나지 않는다는 증명은 없다.

# 정의

$a(1)=a(2)=1$ 이고 $n\gt 2$ 에서 다음과 같이 정한 수열을 Hofstadter Q 수열이라 한다[^1].

$$
a(n)=a\bigl(n-a(n-1)\bigr)+a\bigl(n-a(n-2)\bigr)
$$

처음 $40$ 항은 다음과 같다[^1].

$$
\begin{aligned}
&1,1,2,3,3,4,5,5,6,6,6,8,8,8,10,9,10,11,11,12,\cr
&12,12,12,16,14,14,16,16,16,16,20,17,17,20,21,19,20,22,21,22
\end{aligned}
$$

정수열 백과사전 OEIS(On-Line Encyclopedia of Integer Sequences)에서의 번호는 A005185 다.

# 성질

## 항이 정해지는지

모든 양의 정수 $n$ 에서 $a(n)$ 이 정해지는지는 알려져 있지 않다[^1]. 계산으로는 $n\le 4.40955568128\cdot 10^{11}$ 까지 모든 항이 정해진다는 것이 확인되었다[^1]. 항이 얼마나 빨리 커지는지도 알려져 있지 않다[^1].

$a(1)$ 은 $a(3)$ 부터의 어느 항을 만드는 데에도 더해지지 않는다[^2]. 실제로 위의 계산에서 더해진 항은 $a(2)$ 부터다.

## 항상 정해지는 이웃 수열

거슬러 올라가는 방법을 조금 바꾼 **Hofstadter–Conway 수열(Hofstadter–Conway sequence)** 은 $a(1)=a(2)=1$ 에서 다음과 같이 정한다[^3].

$$
a(n)=a\bigl(a(n-1)\bigr)+a\bigl(n-a(n-1)\bigr)
$$

처음 항은 $1,1,2,2,3,4,4,4,5,6,7,7,8,8,8,8,9$ 다[^3]. 이 수열은 모든 $n$ 에서 정해진다. $m\lt n$ 에서 $1\le a(m)\le m$ 이라 두면 $a(n-1)$ 과 $n-a(n-1)$ 이 모두 $1$ 이상 $n-1$ 이하라서 두 항이 정해진다. 또 $a(a(n-1))\le a(n-1)$, $a(n-a(n-1))\le n-a(n-1)$ 이므로 더하면 $a(n)\le n$ 이고, [수학적 귀납법](mathematical-induction.md)으로 모든 $n$ 에서 $1\le a(n)\le n$ 이다.

Q 수열에서는 같은 논증이 통하지 않는다. 두 칸 수 $n-a(n-1)$ 과 $n-a(n-2)$ 가 따로 놀아서, 두 항이 각각 거슬러 올라간 칸 수보다 작다고 해도 합이 $n$ 을 넘을 수 있기 때문이다.

Hofstadter–Conway 수열은 이웃한 두 항의 차가 $0$ 이나 $1$ 이고, $a(2^k)=2^{k-1}$ 이며, $a(n)/n$ 이 $1/2$ 로 수렴한다[^3]. J. H. Conway 는 이 수렴이 정해진 오차 안에 드는 가장 작은 $n$ 을 찾는 데 상금을 걸었고, C. L. Mallows 가 그 상금을 받았다[^3].

# 활용

- 자기 참조 점화식의 예. 다음 항이 앞 항의 값에 따라 어느 항을 볼지 정하는 수열이고, [Recamán 수열](recaman-sequence.md)처럼 규칙은 짧지만 전체 모양을 증명하기 어려운 수열의 예로 쓰인다.
- 계산 실험. 항이 정해지는지 증명이 없으므로, 수열이 끊기지 않는 범위를 넓히는 것이 계산으로 할 수 있는 일이다.

```javascript
// Hofstadter Q 수열의 처음 N 항을 만든다. 거슬러 올라갈 항이 없으면 그 자리를 돌려준다
function hofstadterQ(N) {
  const a = [0, 1, 1];
  for (let n = 3; n <= N; n++) {
    const i = n - a[n - 1];
    const j = n - a[n - 2];
    if (i < 1 || j < 1) return { terms: a.slice(1), brokeAt: n };
    a.push(a[i] + a[j]);
  }
  return { terms: a.slice(1), brokeAt: null };
}
```

[^1]: OEIS, A005185 "Hofstadter Q-sequence", https://oeis.org/A005185
[^2]: Wikipedia, "Hofstadter sequence", https://en.wikipedia.org/wiki/Hofstadter_sequence
[^3]: OEIS, A004001, https://oeis.org/A004001

# 연관 문서

## 선수지식

- [Fibonacci 수](fibonacci-numbers.md)

## 더 알아보기

아직 연결한 문서가 없다.

#combinatorics #number_theory #algorithms
