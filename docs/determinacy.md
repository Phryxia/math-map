# 결정성

# 개요

**결정성(determinacy)** 은 두 사람이 번갈아 자연수를 내놓아 무한 수열을 만드는 게임에서 어느 한쪽에 필승 전략이 있다는 성질이다. 틱택토처럼 유한 번에 끝나는 게임은 마지막 수부터 거꾸로 올라가며 승패를 정해 필승 전략이 있음을 보이지만, 수열이 끝없이 이어지는 게임에는 마지막 수가 없어 이 방법을 쓸 수 없다. 결정성은 승리 조건이 위상적으로 단순하면 $\mathsf{ZFC}$ 에서 증명되고, 조건이 복잡해질수록 더 강한 공리가 있어야 증명된다.

# 직관

틱택토처럼 유한 번에 끝나는 게임은 마지막 수부터 거꾸로 올라가며 각 위치의 승패를 정하면 어느 한쪽에 필승 전략이 있다. 두 사람이 번갈아 $0$ 과 $1$ 을 끝없이 내놓아 무한 수열을 만드는 게임에는 마지막 수가 없으므로 이 귀납을 시작할 자리가 없다.

승리 조건이 미리 정한 유한 단계에서 판정되면 유한 게임과 같다. 이긴 수열의 모임이 "처음 세 항이 $0,1,0$ 이다" 라면 세 수를 낸 시점에 승패가 정해지고 그 뒤의 수는 결과를 바꾸지 못하므로, 세 번째 수까지의 유한 게임에 역방향 귀납을 쓰면 된다.

유한 수열 $s$ 로 시작하는 무한 수열 전체를 $N_s$ 라 하고, $N_s$ 들의 합집합으로 쓰이는 집합을 열린집합으로 두면 $\mathbb N^{\mathbb N}$ 이 Baire 공간(Baire space)이 된다. 이긴 수열의 모임이 열린집합이면 I 은 어떤 유한 단계에 이르러 이기지만, 그 단계가 몇 번째인지는 미리 정해지지 않는다. 그래서 유한 게임으로 바로 돌아가지 않고, 성질 절의 Gale–Stewart 정리가 다른 논법으로 결정성을 보인다.

# 정의

## 무한 게임

$A\subseteq\mathbb N^{\mathbb N}$ 에 대해 게임 $G(A)$ 를 다음으로 둔다. 두 참가자 I 과 II 가 번갈아 자연수를 내놓아 $a_0,a_1,a_2,\dots$ 를 만들고, I 이 번호가 짝수인 항 $a_0,a_2,\dots$ 를, II 가 번호가 홀수인 항 $a_1,a_3,\dots$ 를 낸다. 결과 수열이 $A$ 에 들면 I 이, 들지 않으면 II 가 이긴다.

직관 절의 예는 $A$ 가 처음 세 항이 $0,1,0$ 인 수열 전체인 게임이다. I 이 $a_0$ 과 $a_2$ 를, II 가 $a_1$ 을 내므로 II 가 $a_1=2$ 를 내면 결과 수열은 $A$ 에 들지 않는다.

## 전략

I 의 **전략(strategy)** 은 길이가 짝수인 유한 수열에, II 의 전략은 길이가 홀수인 유한 수열에 자연수를 대응시키는 함수다. 차례가 온 참가자가 지금까지의 수열을 보고 다음 수를 정하는 규칙이다. I 이 $\sigma$ 를 따른다는 것은 $a_{2n}=\sigma(a_0,\dots,a_{2n-1})$ 로 둔다는 뜻이고, II 가 $\tau$ 를 따른다는 것은 $a_{2n+1}=\tau(a_0,\dots,a_{2n})$ 로 둔다는 뜻이다. $\sigma$ 가 I 의 **필승 전략(winning strategy)** 이라는 것은 II 가 어떻게 응수하든 결과 수열이 $A$ 에 든다는 것이다. II 의 필승 전략도 같은 방식으로 정의한다.

위 예에서 길이 $1$ 인 수열에 $2$ 를, 길이가 홀수인 그 밖의 수열에 $0$ 을 대응시키는 $\tau$ 는 II 의 필승 전략이다. I 이 무엇을 내든 $a_1=2\ne 1$ 이므로 결과 수열이 $A$ 에 들지 않는다.

## 결정성

$G(A)$ 가 **결정된다(determined)** 는 것은 I 이나 II 에게 필승 전략이 있다는 것이다. 위 예의 게임은 II 에게 필승 전략이 있으므로 결정된다. 집합족 $\Gamma$ 에 대해 $\Gamma$-결정성은 $\Gamma$ 에 속하는 모든 $A$ 에서 $G(A)$ 가 결정된다는 명제다. $\Gamma$ 가 열린집합 전체이면 열린 결정성(open determinacy)이고, $\mathbb N^{\mathbb N}$ 의 부분집합 전체이면 이 명제를 **결정성 공리(axiom of determinacy)** $\mathsf{AD}$ 라 한다.

# 성질

## Gale–Stewart 정리

Gale–Stewart 정리(Gale–Stewart theorem)는 다음이다. $A$ 가 Baire 공간 $\mathbb N^{\mathbb N}$ 에서 열린집합이면 $G(A)$ 가 결정된다[^1].

증명은 다음과 같다. I 에게 필승 전략이 없다고 하고, II 의 필승 전략을 만든다. 길이가 짝수인 유한 수열 $p$, 곧 I 의 차례인 위치에서, $p$ 로 시작해 이어 가는 게임에 I 의 필승 전략이 없으면 $p$ 가 좋다고 부른다. 가정으로 빈 수열은 좋다.

$p$ 가 좋고 I 이 $a$ 를 내면, $p\frown a\frown b$ 가 좋은 $b$ 가 있다. 그런 $b$ 가 없으면 모든 $b$ 에 대해 $p\frown a\frown b$ 에서 I 의 필승 전략이 있으므로, I 은 $p$ 에서 $a$ 를 내고 II 의 응수 $b$ 에 맞는 전략을 이어 쓰면 이긴다. 이는 $p$ 가 좋다는 데 어긋난다.

II 가 매번 그런 $b$ 를 하나 고르는 전략 $\tau$ 를 따르면, 결과 수열 $x$ 의 짝수 길이 시작 조각 $x\restriction 2n$ 이 모두 좋다. $x\in A$ 라 하자. $A$ 가 열린집합이므로 $x\in N_s\subseteq A$ 인 시작 조각 $s$ 가 있고, $s$ 를 늘려 길이가 짝수인 $x\restriction 2n$ 으로 잡아도 $N_{x\restriction 2n}\subseteq A$ 다. 그러면 $x\restriction 2n$ 에서 I 은 무엇을 내든 이기므로 $x\restriction 2n$ 이 좋지 않다. 이 모순으로 $x\notin A$ 이고, $\tau$ 가 II 의 필승 전략이다.

## Borel 결정성

Martin 은 $A$ 가 $\mathbb N^{\mathbb N}$ 의 Borel 집합, 곧 [Borel 계층](borel-hierarchy.md)에 드는 집합이면 $G(A)$ 가 $\mathsf{ZFC}$ 에서 결정된다는 것을 증명했다[^5]. 열린집합에서 시작해 여집합과 가산 합집합으로 만든 집합이 모두 결정된다는 뜻이다. 증명은 Borel 집합의 게임을 더 큰 수 집합 위의 열린 게임으로 바꾸고 Gale–Stewart 정리를 쓴다.

## 선택공리와의 충돌

$\mathsf{ZFC}$ 에서 결정되지 않는 $A$ 가 있다. 전략은 유한 수열에서 자연수로 가는 함수이므로 I 의 전략도 II 의 전략도 $2^{\aleph_0}$ 개다. [선택공리](axiom-of-choice.md)로 I 의 전략을 $\sigma_\alpha$, II 의 전략을 $\tau_\alpha$ ($\alpha\lt 2^{\aleph_0}$) 로 번호 매긴다. 한 전략을 따르는 결과 수열도 상대가 수를 마음대로 고르므로 $2^{\aleph_0}$ 개다.

초한귀납으로 단계 $\alpha$ 마다 두 수열을 고른다. 앞 단계에서 고른 수열은 $2^{\aleph_0}$ 개 미만이므로, $\sigma_\alpha$ 를 따르는 결과 수열 가운데 아직 고르지 않은 $y_\alpha$ 와, $\tau_\alpha$ 를 따르는 결과 수열 가운데 아직 고르지 않은 $x_\alpha$ 를 서로 다르게 고를 수 있다. $A=\lbrace x_\alpha\thinspace\colon\thinspace\alpha\lt 2^{\aleph_0}\rbrace$ 로 두면 $y_\alpha\notin A$ 이므로 $\sigma_\alpha$ 가 필승이 아니고, $x_\alpha\in A$ 이므로 $\tau_\alpha$ 가 필승이 아니다.

따라서 $\mathsf{AD}$ 는 선택공리 없이 $\mathsf{ZF}$ 에 종속선택(dependent choice), 곧 [선택공리의 약한 형태](weak-choice-principles.md) 하나만 더한 체계에서 묻는다.

## 결정성에서 오는 정칙성

Baire 공간 $\mathbb N^{\mathbb N}$ 은 [무리수](irrational-numbers.md) 전체와 위상동형이므로, 그 부분집합의 결정성을 실수 집합에 관한 결론으로 옮길 수 있다. $\mathsf{ZF}+\mathsf{AD}$ 에서 $\mathbb R$ 의 모든 부분집합이 Lebesgue [측도](measure.md)로 [가측](measurable-functions.md)이고 Baire 성질(Baire property)을 갖는다[^6]. 비가측 집합을 만드는 [Vitali 집합](vitali-set.md)의 구성은 선택공리를 쓰므로 이 체계에서 통하지 않는다.

## 큰 기수에서 오는 결정성

측도 가능 기수(measurable cardinal)가 있으면 해석적 집합(analytic set)의 결정성이 성립한다[^2]. [큰 기수](large-cardinals.md)의 세기를 올리면 결정성이 성립하는 집합족도 넓어진다. [Woodin 기수](large-cardinal-hierarchy.md)가 $n$ 개 있고 그 위에 측도 가능 기수가 있으면 $\mathbf\Pi^1_{n+1}$ 집합이 결정되고, Woodin 기수가 무한히 많으면 [사영 계층](projective-hierarchy.md)의 집합 전체가 결정된다[^3]. $L(\mathbb R)$ 은 실수 전체에서 출발해 [구성가능 우주](constructible-universe.md)처럼 정의 가능한 부분집합을 쌓은 가장 작은 내부 모형이다. 무한히 많은 Woodin 기수 위에 측도 가능 기수가 있으면 $L(\mathbb R)$ 에서 $\mathsf{AD}$ 가 성립한다[^4].

# 활용

- 무모순성 강도(consistency strength)의 순서: Woodin 은 $\mathsf{ZF}+\mathsf{AD}$ 가 무모순인 것과 무한히 많은 Woodin 기수를 갖는 $\mathsf{ZFC}$ 가 무모순인 것이 동치임을 보였다[^6]. 큰 기수의 세기 순서에서 결정성이 한 단계를 차지한다.
- 사영집합의 성질: 사영 결정성(projective determinacy) 아래에서 모든 사영집합이 Lebesgue 가측이고 완전집합 성질(perfect set property)과 Baire 성질을 가지며, 사영 이항관계는 모두 사영집합으로 균일화(uniformization)된다[^7]. 고전 기술적 집합론이 해석적 집합 근처에서만 얻은 결과가 사영 계층 전체로 올라간다.
- $L(\mathbb R)$ 의 구조: $L(\mathbb R)$ 에서 $\mathsf{AD}$ 가 성립하면 그 모형 안의 기수 구조가 $\mathsf{AD}$ 의 귀결로 정해진다. 선택공리가 없는 모형을 큰 기수로 통제하는 표준 사례다.
- 게임 논법: 집합의 성질을 게임의 승패로 바꿔 증명한다. Banach–Mazur 게임(Banach–Mazur game)에서는 두 참가자가 번갈아 점점 작아지는 열린집합을 고르고, 이 게임의 승패가 목표 집합이 [Baire 범주 정리](baire-category.md)의 뜻에서 얼마나 큰지와 이어진다. $\mathsf{AD}$ 아래에서는 실수의 모든 부분공간에서 이 게임이 결정되고, 그로부터 모든 실수 집합이 Baire 성질을 갖는다[^6].

[^1]: D. Gale, F. M. Stewart, *Infinite games with perfect information*, in: Contributions to the Theory of Games II, Annals of Mathematics Studies **28**, Princeton University Press, 1953, 245–266.
[^2]: D. A. Martin, *Measurable cardinals and analytic games*, Fundamenta Mathematicae **66** (1970), 287–291.
[^3]: D. A. Martin, J. R. Steel, *A proof of projective determinacy*, Journal of the American Mathematical Society **2** (1989), 71–125.
[^4]: A. Kanamori, *The Higher Infinite*, 2nd ed., Springer, 2003, ISBN 978-3-540-88866-6, 32 절.
[^5]: D. A. Martin, *Borel determinacy*, Annals of Mathematics **102** (1975), 363–371.
[^6]: "Axiom of determinacy", Wikipedia, https://en.wikipedia.org/wiki/Axiom_of_determinacy
[^7]: "Projective determinacy", Wikipedia, https://en.wikipedia.org/wiki/Projective_determinacy

# 연관 문서

## 선수지식

- [큰 기수](large-cardinals.md)

## 더 알아보기

- [패리티 게임](parity-games.md)

#set_theory #logic #foundations
