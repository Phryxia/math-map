# Hahn 급수

# 개요

**Hahn 급수(Hahn series)** 는 지수가 유리수나 실수인 거듭제곱 $t^\gamma$ 를 무한히 더한 형식적 급수 가운데, 지수들이 어느 부분을 골라도 가장 작은 것을 갖는 급수다. 표수 $p$ 에서 방정식 $x^p-x=t^{-1}$ 의 근 $t^{-1/p}+t^{-1/p^2}+\cdots$ 는 지수의 분모가 한없이 커져서 [Puiseux 급수](puiseux-series.md)가 아니다.

이 근은 지수 $-1/p\lt -1/p^2\lt\cdots$ 가 아래에서 위로 올라가므로 어느 부분에도 가장 작은 지수가 있다. 그런 급수를 전부 모으면 곱셈의 계수가 유한합으로 계산되는 체가 나오고, 이 근이 그 안에 들어간다.

# 직관

Puiseux 급수체에 없는 근을 담으려고 지수를 아무 유리수나 허용해 본다. 다음 두 급수를 곱한다.

$$
\begin{gathered}
f=t+t^{1/2}+t^{1/3}+\cdots\cr
g=t^{-1}+t^{-1/2}+t^{-1/3}+\cdots
\end{gathered}
$$

$t^{1/n}\cdot t^{-1/n}=t^0$ 이 모든 $n$ 에서 나오므로 곱의 상수항은 $1$ 을 무한히 더한 것이라 정해지지 않는다.

막힌 이유는 $f$ 의 지수 $1,1/2,1/3,\dots$ 이 끝없이 내려가는 데 있다. 가장 작은 지수가 없으니 곱의 상수항을 만드는 짝이 무한히 생긴다.

그래서 지수가 끝없이 내려가는 것만 막는다. 개요의 근은 지수가 $-1/p,-1/p^2,\dots$ 으로 올라가며 $0$ 에 다가간다. 어느 지수들을 골라도 그 가운데 가장 작은 것이 있다. 이런 급수 둘을 곱하면 지수 $\gamma$ 를 만드는 짝 $\alpha+\beta=\gamma$ 가 유한 개뿐이라 계수가 유한합으로 나온다.

# 정의

## 정렬된 지주

순서가 덧셈과 맞는 아벨군 $\Gamma$ 를 고른다. 곧 $\alpha\le\beta$ 이면 $\alpha+\gamma\le\beta+\gamma$ 다. $\mathbb Z$, $\mathbb Q$, $\mathbb R$ 이 이런 군이다.

함수 $f:\Gamma\to k$ 의 **지주(support)** 는 $f(\gamma)\ne 0$ 인 $\gamma$ 의 집합이다. 지주가 정렬순서(well-order)인 것, 곧 공집합이 아닌 모든 부분집합이 최솟값을 갖는 것을 **정렬된 지주(well-ordered support)** 라 한다. 정렬순서는 [서수](ordinals.md)를 정의하는 순서와 같다.

직관 절의 $f$ 의 지주 $\lbrace 1,1/2,1/3,\dots\rbrace$ 는 최솟값이 없어 정렬되지 않았다. 개요의 근의 지주 $\lbrace -1/p,-1/p^2,\dots\rbrace$ 는 정렬되어 있다.

## Hahn 급수체

체 $k$ 와 군 $\Gamma$ 에 대한 **Hahn 급수체(Hahn series field)** $k((t^\Gamma))$ 는 지주가 정렬된 함수 $f:\Gamma\to k$ 전체다. $f$ 를 지주의 $\gamma$ 마다 $f(\gamma)t^\gamma$ 를 더한 급수로 적고, 덧셈은 계수별로, 곱셈은 다음 식으로 정의한다.

$$
(fg)(\gamma)=\sum f(\alpha)g(\beta)
$$

합은 $\alpha+\beta=\gamma$ 인 짝 전체에 걸친다.

$\Gamma=\mathbb Z$ 이면 지주가 정렬된 것과 음의 지수가 유한 개인 것이 같아서 $k((t^{\mathbb Z}))$ 는 [형식적 Laurent 급수](formal-laurent-series.md)체 $k((t))$ 다.

$0$ 이 아닌 $f$ 의 **차수(order)** $v(f)$ 는 지주의 최솟값이다. 개요의 근은 $v(x)=-1/p$ 다.

# 성질

## 곱셈의 유한성

$f$, $g$ 의 지주 $A$, $B$ 가 정렬되어 있으면 각 $\gamma$ 에 대해 $\alpha+\beta=\gamma$ 인 짝 $(\alpha,\beta)\in A\times B$ 는 유한 개이고, 합의 집합 $A+B$ 도 정렬되어 있다.

짝이 무한히 많다고 하자. 정렬된 집합의 무한열은 증가하는 부분열을 가지므로 서로 다른 $\alpha_1\lt\alpha_2\lt\cdots$ 를 고를 수 있다. 그러면 $\beta_i=\gamma-\alpha_i$ 는 끝없이 줄어들어 $B$ 의 부분집합 $\lbrace\beta_i\rbrace$ 에 최솟값이 없다. $A+B$ 의 정렬도 같은 논법으로 증명된다. 그래서 곱이 다시 $k((t^\Gamma))$ 의 원소다.

## 체

$k((t^\Gamma))$ 는 체다[^1].

역원은 $0$ 이 아닌 $f$ 를 $f=at^{\gamma}(1-h)$ 로 적어 만든다. 여기서 $a$ 는 최저차 계수, $\gamma=v(f)$ 이고 $v(h)\gt 0$ 이다. 그러면 $1-h$ 의 역원은 다음 합이다.

$$
\frac{1}{1-h}=1+h+h^2+\cdots
$$

이 합의 각 지수는 유한 개의 $h^n$ 에만 나타나고 지주 전체의 합집합이 정렬되어 있다는 것이 Neumann 보조정리(Neumann's lemma)다[^2].

## 대수적 닫힘

$k$ 가 대수적으로 닫힌 체이고 $\Gamma$ 가 나눗셈이 되는 군, 곧 모든 $\gamma$ 와 양의 정수 $n$ 에 대해 $n\delta=\gamma$ 인 $\delta$ 가 있는 군이면 $k((t^\Gamma))$ 는 대수적으로 닫혀 있다[^3]. 표수에 상관없이 성립한다.

$\Gamma=\mathbb Q$ 이면 Puiseux 급수체 $k\lbrace\lbrace t\rbrace\rbrace$ 가 $k((t^{\mathbb Q}))$ 에 들어간다. 표수 $0$ 에서는 Newton–Puiseux 정리(Newton–Puiseux theorem)에 따라 $k((t))$ 의 [대수적 폐포](algebraic-closure.md)가 Puiseux 급수체 자체이고, 표수 $p$ 에서는 대수적 폐포가 Puiseux 급수체보다 크며 $k((t^{\mathbb Q}))$ 안에 있다. 개요의 근이 그 차이에 속한다.

표수 $p$ 에서 $\overline{\mathbb F_p}((t^{\mathbb Q}))$ 의 원소 가운데 어느 것이 $\mathbb F_p((t))$ 위에서 대수적인지는 Kedlaya 가 지주와 계수의 조건으로 기술했다[^4].

## 순서

$k=\mathbb R$ 이면 최저차 계수가 양수인 급수를 양수로 정해 $\mathbb R((t^\Gamma))$ 가 순서체(ordered field)가 된다. $t$ 는 양수이고 모든 양의 실수 $r$ 보다 작다. $r-t$ 의 최저차 계수가 $r\gt 0$ 이기 때문이다.

$\Gamma$ 가 나눗셈이 되는 군이면 $\mathbb R((t^\Gamma))$ 는 [실폐체](real-closed-fields.md)다. $\mathbb R((t^\Gamma))$ 에 $\sqrt{-1}$ 을 더한 체가 $\mathbb C((t^\Gamma))$ 이고 이것이 대수적으로 닫혀 있다.

# 활용

- 양의 표수의 대수적 폐포. $\mathbb F_p((t))$ 위의 Artin–Schreier 확대의 근을 Hahn 급수로 적는다. [Artin–Schreier 이론](artin-schreier-theory.md)의 $x^p-x=t^{-1}$ 이 개요의 예다.
- 비아르키메데스(non-Archimedean) 순서체. $\mathbb R((t^{\mathbb Q}))$ 는 무한소 $t$ 와 무한대 $t^{-1}$ 을 포함하는 실폐체이고, 실폐체의 모형을 만드는 데 쓰인다.
- [초현실수](surreal-numbers.md). Conway 정규형(Conway normal form)은 $\omega$ 의 거듭제곱을 지수가 줄어드는 정렬된 순서로 더한 합이고, $\omega$ 를 $t^{-1}$ 로 바꾸면 Hahn 급수의 꼴이다.
- 부값체. Hahn 급수체는 극대 완비(maximally complete) 부값체(valued field)이고, 부값체를 같은 잉여체(residue field)와 값군(value group)을 갖는 Hahn 급수체에 묻는 정리에 쓰인다[^5].

[^1]: H. Hahn, "Über die nichtarchimedischen Größensysteme", Sitzungsberichte der Kaiserlichen Akademie der Wissenschaften Wien 116 (1907), 601–655.

[^2]: B. H. Neumann, "On ordered division rings", Transactions of the American Mathematical Society 66 (1949), 202–252.

[^3]: S. MacLane, "The universality of formal power series fields", Bulletin of the American Mathematical Society 45 (1939), 888–890.

[^4]: K. S. Kedlaya, "The algebraic closure of the power series field in positive characteristic", Proceedings of the American Mathematical Society 129 (2001), 3461–3470.

[^5]: I. Kaplansky, "Maximal fields with valuations", Duke Mathematical Journal 9 (1942), 303–321.

# 연관 문서

## 선수지식

- [Puiseux 급수](puiseux-series.md)
- [서수](ordinals.md)

## 더 알아보기

아직 연결한 문서가 없다.

#field_theory #algebra #set_theory
