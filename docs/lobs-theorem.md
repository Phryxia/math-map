# Löb 정리

# 개요

**Löb 정리(Löb's theorem)** 는 Peano 산술(Peano arithmetic, PA)이 "문장 $P$ 가 증명되면 $P$ 는 참이다" 를 증명하면 PA 가 $P$ 자체를 증명한다는 정리다[^1]. 산술 이론이 자기 증명을 믿을 수 있는지, 곧 모든 문장 $P$ 에 대해 " $P$ 가 증명되면 $P$" 를 증명할 수 있는지 물을 수 있다. Löb 정리는 이론이 그렇게 말할 수 있는 문장은 이미 증명한 문장뿐이라고 답한다. $P$ 를 거짓인 문장 $0=1$ 로 두면 [Gödel 불완전성 정리](godel-incompleteness.md)의 제2정리가 따라 나온다.

# 직관

"이 문장은 증명된다" 고 말하는 문장 $H$ 를 생각한다. 대각선 보조정리로 다음을 만족하는 $H$ 를 만들 수 있다.

$$
H\leftrightarrow\mathrm{Pr}(\ulcorner H\urcorner)
$$

Gödel 문장 "이 문장은 증명되지 않는다" 는 증명되지 않는다. 그렇다면 $H$ 는 증명될까? 동치의 오른쪽에서 왼쪽 방향으로 PA 는 $\mathrm{Pr}(\ulcorner H\urcorner)\to H$ 를 증명한다. 곧 PA 는 $H$ 에 대해 "증명되면 참이다" 를 안다. Löb 정리는 이것만으로 PA 가 $H$ 를 증명한다고 말한다. 순환하는 듯 보이는 자기 주장이 실제로 증명되는 것이다.

반대로 $P$ 가 $0=1$ 이면 " $0=1$ 이 증명되면 $0=1$" 은 " $0=1$ 은 증명되지 않는다", 곧 PA 의 무모순성 $\mathrm{Con}(\mathrm{PA})$ 다. Löb 정리에 따르면 PA 가 이것을 증명하면 $0=1$ 도 증명한다. 그래서 무모순인 PA 는 자기 무모순성을 증명하지 못한다.

# 정의

[Peano 공리](peano-axioms.md) 문서의 1차 이론 PA 와, Gödel 불완전성 정리 문서의 증명 가능성 술어 $\mathrm{Pr}(x)$ 를 쓴다. $\mathrm{Pr}(\ulcorner A\urcorner)$ 는 "부호가 $\ulcorner A\urcorner$ 인 문장 $A$ 가 PA 에서 증명된다" 를 뜻하는 산술 문장이다. 이 술어는 세 파생 조건을 만족한다[^1]. 조건 1 은 PA 가 $A$ 를 증명하면 PA 가 $\mathrm{Pr}(\ulcorner A\urcorner)$ 도 증명한다는 것이다. 조건 2 와 조건 3 은 PA 가 각각 다음 두 식을 증명한다는 것이다.

$$
\begin{aligned}
&\mathrm{Pr}(\ulcorner A\to B\urcorner)\to\bigl(\mathrm{Pr}(\ulcorner A\urcorner)\to\mathrm{Pr}(\ulcorner B\urcorner)\bigr)\cr
&\mathrm{Pr}(\ulcorner A\urcorner)\to\mathrm{Pr}(\ulcorner\mathrm{Pr}(\ulcorner A\urcorner)\urcorner)
\end{aligned}
$$

정리(Löb). 문장 $P$ 에 대해 PA 가 $\mathrm{Pr}(\ulcorner P\urcorner)\to P$ 를 증명하면 PA 는 $P$ 를 증명한다[^1].

이 정리를 PA 안으로 옮긴 판도 성립한다[^1].

$$
\mathrm{PA}\vdash\mathrm{Pr}(\ulcorner\mathrm{Pr}(\ulcorner P\urcorner)\to P\urcorner)\to\mathrm{Pr}(\ulcorner P\urcorner)
$$

# 성질

## 증명

$\mathrm{Pr}(\ulcorner A\urcorner)$ 를 $\Box A$ 로 줄여 쓴다. PA 가 $\Box P\to P$ 를 증명한다고 하자. 아래의 "증명된다" 는 모두 PA 에서 증명된다는 뜻이다.

1. 대각선 보조정리를 $\Box x\to P$ 꼴의 논리식에 써서, $\psi\leftrightarrow(\Box\psi\to P)$ 가 증명되는 문장 $\psi$ 를 얻는다.
2. 그 가운데 $\psi\to(\Box\psi\to P)$ 에 조건 1 을 쓰고 조건 2 를 두 번 쓰면 $\Box\psi\to(\Box\Box\psi\to\Box P)$ 가 증명된다.
3. 조건 3 으로 $\Box\psi\to\Box\Box\psi$ 가 증명되므로, 2 와 합쳐 $\Box\psi\to\Box P$ 가 증명된다.
4. 가정 $\Box P\to P$ 와 이으면 $\Box\psi\to P$ 가 증명된다.
5. 1 의 다른 방향 $(\Box\psi\to P)\to\psi$ 와 4 로 $\psi$ 가 증명된다.
6. 조건 1 로 $\Box\psi$ 가 증명되고, 4 로 $P$ 가 증명된다. ∎

가정 $\Box P\to P$ 는 4 단계에서 한 번만 쓰인다[^1].

## 제2불완전성 정리

$P$ 를 $0=1$ 로 둔다. PA 가 $\mathrm{Con}(\mathrm{PA})$, 곧 $\neg\Box(0=1)$ 을 증명한다고 하자. $\neg\Box(0=1)$ 은 논리적으로 $\Box(0=1)\to 0=1$ 과 동치이므로 Löb 정리로 PA 는 $0=1$ 을 증명한다. 그러므로 PA 가 무모순이면 $\mathrm{Con}(\mathrm{PA})$ 는 PA 에서 증명되지 않는다[^1].

## 반영 원리의 한계

모든 문장 $P$ 에 대해 $\Box P\to P$ 를 공리로 더한 것을 반영 원리(reflection principle)라 한다. Löb 정리에 따르면 PA 가 증명하는 $\Box P\to P$ 는 PA 가 이미 증명한 $P$ 에 대한 것뿐이다. 그래서 PA 가 증명하지 않는 $P$ 마다 $\Box P\to P$ 는 PA 에서 증명되지 않는 새 문장이다.

## 증명 가능성 논리

형식화된 판을 상자 기호로 쓰면 다음 식이 된다.

$$
\Box(\Box p\to p)\to\Box p
$$

이 식을 Gödel–Löb 공리라 하고, 양상논리 K4 에 이 공리를 더한 체계가 증명 가능성 논리 GL 이다. GL 은 증명 가능성 논리에서 가장 많이 연구된 체계다[^1]. Gödel 불완전성 정리 문서의 증명 가능성 논리 절이 이 체계와 PA 의 관계를 다룬다.

# 활용

- 자기 주장 문장. "이 문장은 증명된다" 는 증명된다. 직관 절의 $H$ 가 그 예다.
- 제2불완전성 정리의 짧은 증명. 파생 조건 세 개와 대각선 보조정리만으로 무모순성의 증명 불가능성이 나온다.
- 이론의 자기 신뢰. 이론이 "내가 증명하는 것은 참이다" 를 증명할 수 있는 문장은 이미 증명한 문장뿐이다.

[^1]: Löb's theorem, Wikipedia. M. H. Löb, "Solution of a Problem of Leon Henkin", Journal of Symbolic Logic 20(2) (1955), 115–118 을 원 논문으로 든다. https://en.wikipedia.org/wiki/L%C3%B6b%27s_theorem

# 연관 문서

## 선수지식

- [Gödel 불완전성 정리](godel-incompleteness.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations
