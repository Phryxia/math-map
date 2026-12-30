# 시퀀트 계산

# 개요

**시퀀트 계산(sequent calculus)** 은 "이 가정들이 모두 참이면 저 결론들 가운데 하나는 참이다" 꼴의 판단을 기본 단위로 삼아, 논리 기호마다 왼쪽에 넣는 규칙과 오른쪽에 넣는 규칙을 하나씩 두는 증명 체계다. 어떤 식에 증명이 있는지 기계로 찾으려 하면, 보통의 증명 체계에서는 전건 긍정처럼 결론에 없는 중간 식을 지어내야 하는 단계가 있어 탐색이 막막하다. 시퀀트 계산에서는 그런 단계가 절단 규칙 하나로 모이고, 절단 제거 정리가 그 규칙 없이도 같은 것이 증명된다고 보장한다. 그래서 증명을 결론에서 위로 거꾸로 짜 올라가면, 결론에 든 식의 부분식만 보면 된다.

# 직관

[1차 논리](first-order-logic.md)에서 $A\land B$ 에서 $B\land A$ 가 따라 나온다는 것을 보이려 한다. 결론 $B\land A$ 를 만들려면 $B$ 와 $A$ 를 따로 얻으면 된다. $B$ 는 가정 $A\land B$ 를 쪼개서 얻고, $A$ 도 같다. 이 생각을 거꾸로 적으면 "결론의 맨 바깥 기호를 보고 그 기호를 만드는 규칙을 고른다", "가정의 맨 바깥 기호를 보고 그 기호를 쪼개는 규칙을 고른다" 두 가지다.

시퀀트 계산은 가정과 결론을 한 줄에 함께 적어 이 두 가지를 같은 꼴로 만든다. 가정 쪽에서 기호를 쪼개는 규칙은 왼쪽 규칙, 결론 쪽에서 기호를 만드는 규칙은 오른쪽 규칙이다. 결론을 여럿 허용하면 고전 논리의 배중률도 이 꼴로 증명되고, 결론을 하나로 제한하면 [직관주의](intuitionism.md) 논리가 된다.

중간 식이 필요한 단계는 " $A$ 를 먼저 증명하고, $A$ 를 가정으로 써서 결론을 증명한다" 는 보조정리의 사용이다. 시퀀트 계산은 이것을 절단(cut) 규칙 하나로 따로 떼어 둔다. 절단에서만 결론에 없던 식 $A$ 가 나타나므로, 절단을 쓰지 않는 증명은 결론의 부분식만으로 이루어진다.

# 정의

## 시퀀트

$\Gamma$ 와 $\Delta$ 가 논리식의 유한한 열(비어도 된다)일 때 $\Gamma\vdash\Delta$ 를 **시퀀트(sequent)** 라 한다. $\Gamma$ 를 전건(antecedent), $\Delta$ 를 후건(succedent)이라 한다. 시퀀트 $A_1,\dots,A_m\vdash B_1,\dots,B_n$ 은 $A_1,\dots,A_m$ 이 모두 참이면 $B_1,\dots,B_n$ 가운데 적어도 하나가 참이라는 주장이다[^1]. 곧 왼쪽의 쉼표는 "그리고", 오른쪽의 쉼표는 "또는" 으로 읽는다. 양쪽이 모두 빈 시퀀트 $\vdash$ 는 거짓이다.

예를 들어 $A\land B\vdash B\land A$ 는 $A\land B$ 가 참이면 $B\land A$ 가 참이라는 주장이고, $\vdash A,\lnot A$ 는 $A$ 와 $\lnot A$ 가운데 하나는 참이라는 주장이다.

## 체계 LK

고전 1차 논리의 시퀀트 계산 **LK** 는 공리 $A\vdash A$ 와 아래 규칙으로 이루어진다[^1]. 규칙은 가로줄 위의 시퀀트(윗 시퀀트)에서 아래의 시퀀트(아랫 시퀀트)를 얻는다. $\Gamma,\Delta,\Sigma,\Pi$ 는 식의 열이다.

절단 규칙(cut rule)은 다음과 같다.

$$
\frac{\Gamma\vdash\Delta,A\qquad A,\Sigma\vdash\Pi}{\Gamma,\Sigma\vdash\Delta,\Pi}
$$

구조 규칙(structural rule)은 식을 더하는 약화(weakening), 같은 식 둘을 하나로 줄이는 축약(contraction), 이웃한 두 식의 자리를 바꾸는 교환(exchange)이고, 양쪽에 하나씩 있다. 왼쪽 약화와 오른쪽 축약을 적으면 다음과 같다.

$$
\frac{\Gamma\vdash\Delta}{\Gamma,A\vdash\Delta}\qquad\frac{\Gamma\vdash\Delta,A,A}{\Gamma\vdash\Delta,A}
$$

논리 규칙(logical rule)은 연결사와 한정사마다 왼쪽 규칙과 오른쪽 규칙이 있다. 명제 연결사의 규칙은 다음과 같다. $\land$ 의 왼쪽 규칙은 $A$ 대신 $B$ 를 쪼갠 판본도 있고, $\lor$ 의 오른쪽 규칙은 $A$ 대신 $B$ 를 넣은 판본도 있다.

$$
\begin{aligned}
&\frac{\Gamma,A\vdash\Delta}{\Gamma,A\land B\vdash\Delta}\qquad\frac{\Gamma\vdash A,\Delta\qquad\Gamma\vdash B,\Delta}{\Gamma\vdash A\land B,\Delta}\cr
&\frac{\Gamma,A\vdash\Delta\qquad\Gamma,B\vdash\Delta}{\Gamma,A\lor B\vdash\Delta}\qquad\frac{\Gamma\vdash A,\Delta}{\Gamma\vdash A\lor B,\Delta}\cr
&\frac{\Gamma\vdash A,\Delta\qquad\Sigma,B\vdash\Pi}{\Gamma,\Sigma,A\to B\vdash\Delta,\Pi}\qquad\frac{\Gamma,A\vdash B,\Delta}{\Gamma\vdash A\to B,\Delta}\cr
&\frac{\Gamma\vdash A,\Delta}{\Gamma,\lnot A\vdash\Delta}\qquad\frac{\Gamma,A\vdash\Delta}{\Gamma\vdash\lnot A,\Delta}
\end{aligned}
$$

$A[t/x]$ 는 $A$ 의 자유 변수 $x$ 를 항 $t$ 로 바꾼 식이다. 한정사의 규칙은 다음과 같다.

$$
\begin{aligned}
&\frac{\Gamma,A[t/x]\vdash\Delta}{\Gamma,\forall x\thinspace A\vdash\Delta}\qquad\frac{\Gamma\vdash A[y/x],\Delta}{\Gamma\vdash\forall x\thinspace A,\Delta}\cr
&\frac{\Gamma,A[y/x]\vdash\Delta}{\Gamma,\exists x\thinspace A\vdash\Delta}\qquad\frac{\Gamma\vdash A[t/x],\Delta}{\Gamma\vdash\exists x\thinspace A,\Delta}
\end{aligned}
$$

$\forall$ 의 오른쪽 규칙과 $\exists$ 의 왼쪽 규칙에서 $y$ 는 아랫 시퀀트 어디에도 자유롭게 나타나지 않아야 한다. 이 $y$ 를 고유 변수(eigenvariable)라 한다. 아무 성질도 가정하지 않은 $y$ 에 대해 증명했으므로 모든 $x$ 에 대해 증명한 것이 된다.

시퀀트 $\Gamma\vdash\Delta$ 의 **증명(derivation)** 은 맨 위가 모두 공리이고 맨 아래가 $\Gamma\vdash\Delta$ 인, 규칙으로 이어진 나무다. 직관 절의 $A\land B\vdash B\land A$ 는 다음과 같이 증명된다. 공리 $B\vdash B$ 에 $\land$ 의 왼쪽 규칙을 쓰면 $A\land B\vdash B$, 공리 $A\vdash A$ 에 같은 규칙을 쓰면 $A\land B\vdash A$ 다. 이 둘에 $\land$ 의 오른쪽 규칙을 쓰면 $A\land B\vdash B\land A$ 다.

## 체계 LJ

**LJ** 는 후건에 식이 많아야 하나인 시퀀트만 쓰도록 LK 의 규칙을 고친 체계이고, 직관주의 논리에 대해 건전하고 완전하다[^1]. 두 체계 모두 Gentzen 이 1934–1935 년 논문에서 도입했다[^1].

# 성질

## 배중률과 Peirce 법칙

LK 에서 배중률 $\vdash A\lor\lnot A$ 는 다음과 같이 증명된다.

1. 공리 $A\vdash A$ 에 $\lnot$ 의 오른쪽 규칙을 쓰면 $\vdash A,\lnot A$ 다.
2. $\lor$ 의 오른쪽 규칙을 두 번(둘째는 교환으로 $\lnot A$ 를 앞으로 옮긴 뒤) 써서 $\vdash A\lor\lnot A,A\lor\lnot A$ 를 얻는다.
3. 오른쪽 축약으로 $\vdash A\lor\lnot A$ 다.

1 단계의 아랫 시퀀트는 후건에 식이 둘이므로 LJ 에서는 이 증명을 쓸 수 없다. LK 와 LJ 는 후건에 식을 여럿 둘 수 있느냐로 갈린다.

[Peirce 법칙](peirce-law.md) $((A\to B)\to A)\to A$ 도 같은 방식으로 증명된다. 공리 $A\vdash A$ 에 오른쪽 약화를 쓰면 $A\vdash A,B$ 이고, $\to$ 의 오른쪽 규칙으로 $\vdash A,A\to B$ 다. 교환으로 $\vdash A\to B,A$ 로 바꾸고, 이것과 공리 $A\vdash A$ 에 $\to$ 의 왼쪽 규칙을 쓰면 $(A\to B)\to A\vdash A,A$ 이고, 오른쪽 축약과 $\to$ 의 오른쪽 규칙으로 $\vdash((A\to B)\to A)\to A$ 다. 여기서도 $\vdash A,A\to B$ 의 후건에 식이 둘이다.

## 절단 제거 정리

**절단 제거 정리(cut-elimination theorem)** 는 LK 나 LJ 에서 절단을 쓴 증명이 있는 시퀀트에는 절단을 쓰지 않은 증명도 있다는 정리다. Gentzen 이 증명했고, Gentzen 은 이것을 주정리(Hauptsatz)라 불렀다[^2].

절단을 쓰지 않은 증명은 다음 성질을 갖는다.

- 부분식 성질(subformula property). 절단을 뺀 모든 규칙은 윗 시퀀트의 식이 아랫 시퀀트의 식의 부분식(한정사 규칙에서는 변수에 항을 넣은 부분식)이다. 그래서 절단 없는 증명에 나오는 식은 모두 끝 시퀀트의 식의 부분식이다[^2].
- 무모순성(consistency). 빈 시퀀트 $\vdash$ 를 아랫 시퀀트로 갖는 규칙은 절단뿐이다. 공리는 비어 있지 않고, 다른 규칙은 아랫 시퀀트에 식을 남긴다. 그러므로 빈 시퀀트에는 절단 없는 증명이 없고, 절단 제거 정리로 증명이 아예 없다. 곧 체계는 모순을 증명하지 않는다[^2].

절단을 없애면 증명이 매우 길어질 수 있다. 증명의 크기가 지수 함수를 여러 번 겹친 것보다도 빠르게 커질 수 있다[^2].

## 자연연역과 정규화

자연연역(natural deduction)에서 절단 제거에 대응하는 것은 정규화 정리(normalization theorem)이고, Prawitz 가 1965 년에 여러 논리에 대해 증명했다[^2]. [Curry–Howard 대응](curry-howard.md)으로 보면 절단 제거는 단순 타입 lambda 항의 β 축약에 대응한다[^2].

# 활용

- 증명 탐색. 절단 없는 증명은 부분식만 쓰므로, 결론에서 위로 규칙을 거꾸로 적용해 가며 증명을 찾을 수 있다. 매 단계에 고를 규칙은 시퀀트에 든 식의 맨 바깥 기호로 정해진다.
- 보간 정리. 절단 없는 증명에 대한 귀납법은 [Craig 보간 정리](craig-interpolation.md)를 증명하는 가장 강력한 도구 가운데 하나다[^2].
- 무모순성 증명. Gentzen 은 절단 제거 논법을 써서 [Peano 공리](peano-axioms.md) 위의 1차 산술의 무모순성을 초한 귀납으로 증명했다[^1].

[^1]: https://en.wikipedia.org/wiki/Sequent_calculus . G. Gentzen, "Untersuchungen über das logische Schließen I", *Mathematische Zeitschrift* 39 (1934), 176–210 와 그 둘째 부분(1935)을 원전으로 든다.
[^2]: https://en.wikipedia.org/wiki/Cut-elimination_theorem

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #foundations #computation
