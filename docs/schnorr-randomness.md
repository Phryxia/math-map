# Schnorr 무작위성

# 개요

**Schnorr 무작위성(Schnorr randomness)** 은 무작위인 무한 이진 수열을, 검사하는 쪽이 원하는 정확도까지 실제로 끝낼 수 있는 검정만으로 정의한 것이다. [Martin-Löf 무작위성](martin-lof-randomness.md)의 보편 검정은 걸린 수열이 걸렸다는 것을 언젠가 알려 주지만, 걸리지 않을 수열을 두고 얼마나 기다려야 그렇다고 말할 수 있는지는 알려 주지 않는다. 검정이 덮는 집합의 크기까지 계산할 수 있는 검정만 세면 이 문제가 풀리고, 그 결과 [Lebesgue 미분정리](lebesgue-differentiation.md) 같은 일부 측도론 정리가 성립하는 점과 정확히 맞는 무작위성이 나온다.

# 직관

Martin-Löf 무작위성 문서의 검정 $U_n=\lbrack(01)^n\rbrack$ 은 $01$ 이 $n$ 번 이어진 문자열로 시작하는 수열 전체이고 측도가 $2^{-2n}$ 이다. 수열 $x$ 의 처음 $2n$ 자리를 보면 $x$ 가 $U_n$ 에 드는지가 그 자리에서 정해진다.

보편 검정 $V_n$ 은 모든 검정을 열거해 모은 것이다. 문자열을 하나씩 $V_n$ 에 넣어 가므로, $x$ 의 접두사가 들어가면 $x$ 가 걸렸다는 것을 안다. 들어가지 않았다면 아직 안 들어갔을 뿐인지 끝내 안 들어갈지를 가르려면 남은 열거가 덮을 측도를 알아야 한다. $V_n$ 의 측도는 계산할 수 있는 수가 아니므로 이것을 알 길이 없다.[^1]

측도가 계산되는 검정이면 사정이 다르다. 열거한 문자열이 덮은 측도가 전체 측도에서 $2^{-m}$ 이내로 다가간 시점에 멈추면, 남은 열거가 덮을 집합은 측도가 $2^{-m}$ 보다 작다. 그때 걸리지 않았다고 판정해 틀리는 수열 전체의 측도는 $2^{-m}$ 보다 작다. 검정을 이런 것으로 제한하면 검정에 걸리는 수열이 줄어 무작위인 수열이 늘어난다.

# 정의

## Schnorr 검정

$2^{\mathbb N}$ 에 균등측도 $\mu$ 를 준다. Martin-Löf 검정 $(U_n)\_{n\ge 1}$ 의 측도 $\mu(U_n)$ 이 $n$ 에 대해 균등하게 계산 가능한 실수이면 **Schnorr 검정(Schnorr test)** 이라 한다. 곧 $n$ 과 $m$ 을 받아 $\mu(U_n)$ 과의 차가 $2^{-m}$ 이하인 유리수를 내놓는 프로그램이 있다. 모든 Schnorr 검정을 통과하는 수열을 **Schnorr 무작위(Schnorr random)** 라 한다.

직관 절의 $U_n=\lbrack(01)^n\rbrack$ 은 측도가 $2^{-2n}$ 이므로 Schnorr 검정이다. 계산 가능한 수열 $x$ 에 대해 $U_n=\lbrack x_1\dots x_n\rbrack$ 은 측도가 $2^{-n}$ 인 Schnorr 검정이고 $\bigcap_nU_n=\lbrace x\rbrace$ 이므로, 계산 가능한 수열은 Schnorr 무작위가 아니다.

측도 조건을 $\mu(U_n)=2^{-n}$ 으로 바꿔도 같은 수열이 무작위로 남는다.[^1]

## 계산가능 무작위성

함수 $d$ 가 유한 이진 문자열에 음이 아닌 실수를 주고 모든 $\sigma$ 에서 다음을 만족하면 **martingale** 이라 한다.

$$
d(\sigma)=\frac{d(\sigma 0)+d(\sigma 1)}{2}
$$

$d(\sigma)$ 는 $\sigma$ 를 본 뒤 가진 돈이고, 다음 자리가 $0$ 일지 $1$ 일지에 공정한 배당으로 돈을 거는 전략이 된다. 균등측도 아래에서 $n\mapsto d(x_1\dots x_n)$ 은 [Martingale](martingales.md) 이다. $\limsup_n d(x_1\dots x_n)=\infty$ 이면 $d$ 가 $x$ 에서 **성공(succeed)** 한다고 한다. 계산 가능한 martingale 이 하나도 성공하지 않는 수열을 **계산가능 무작위(computably random)** 라 한다.

처음 돈을 $d(\text{빈 문자열})=1$ 로 두고 첫 자리에는 걸지 않는다($d(0)=d(1)=1$). 그 뒤로는 직전 자리가 $0$ 이면 다음 자리 $1$ 에 가진 돈 전부를 걸고, $1$ 이면 $0$ 에 전부 건다. 이 전략이 정하는 $d$ 는 $0101\dots$ 에서 둘째 자리부터 걸음마다 두 배가 되어 성공한다.

# 성질

## 세 무작위성의 포함

다음 포함이 성립하고 두 포함 모두 진부분집합이다[^2][^3].

$$
\text{Martin-Löf 무작위}\subsetneq\text{계산가능 무작위}\subsetneq\text{Schnorr 무작위}
$$

첫째 포함은 [신뢰열](confidence-sequences.md) 문서의 Ville 부등식에서 나온다. martingale 이 어느 접두사에서 $c$ 를 넘는 수열 전체의 측도는 $d(\text{빈 문자열})/c$ 이하다. $d(\text{빈 문자열})\le 1$ 로 맞춘 계산 가능한 martingale $d$ 에서 $d(\sigma)\gt 2^n$ 인 $\sigma$ 를 모으면, 이 집합은 계산가능하게 열거되고 측도가 $2^{-n}$ 이하인 Martin-Löf 검정이 된다. 둘째 포함은 Schnorr 검정마다 그 교집합 위에서 성공하는 계산 가능한 martingale 을 지을 수 있다는 데서 나온다. 측도가 계산되므로 각 $U_n$ 에 거는 돈을 계산할 수 있다.

계산가능 무작위이지만 Martin-Löf 무작위가 아닌 수열은 Schnorr 가 구성했다[^2]. Schnorr 무작위이지만 계산가능 무작위가 아닌 수열은 Wang 이 구성했다[^3].

## 보편 Schnorr 검정의 부재

모든 Schnorr 검정을 거두는 Schnorr 검정은 없다. Schnorr 검정 $(U_n)$ 이 주어지면 $U_1$ 의 여집합 $P$ 는 측도가 $1/2$ 이상인 [Π⁰₁ 부류](pi01-classes.md)이고, $\mu(U_1)$ 이 계산되므로 각 $\sigma$ 에 대해 $\mu(P\cap\lbrack\sigma\rbrack)$ 도 계산된다. $U_1$ 을 열거하다가 덮은 측도가 $\mu(U_1)$ 에서 $\varepsilon$ 이내로 다가가면, 남은 열거가 $\lbrack\sigma\rbrack$ 에 더할 측도도 $\varepsilon$ 이하이기 때문이다. 빈 문자열에서 시작해 $\mu(P\cap\lbrack\sigma i\rbrack)\gt 0$ 인 $i$ 를 차례로 붙인다. 두 자식의 값을 점점 정밀하게 번갈아 근사하면 양수인 쪽이 언젠가 양수로 확인되므로, 먼저 확인된 쪽을 고르면 된다. 이렇게 하면 $P$ 에 속하는 계산 가능한 수열이 나온다. 그 수열은 계산 가능하므로 Schnorr 무작위가 아니지만 $U_1$ 밖에 있어 이 검정에 걸리지 않는다.

## 압축으로 쓴 특징

멈추는 프로그램 $p$ 마다 $2^{-\vert p\vert}$ 를 더한 값 $\sum_{M(p)\downarrow}2^{-\vert p\vert}$ 이 계산 가능한 실수인 접두사 없는 기계를 **계산가능 측도 기계(computable measure machine)** 라 한다. 수열 $x$ 가 Schnorr 무작위인 것은 모든 계산가능 측도 기계 $M$ 에 대해 다음을 만족하는 상수 $c$ 가 있는 것과 동치다.[^4]

$$
K_M(x_1\dots x_n)\ge n-c\qquad(\text{모든 }n)
$$

$K_M$ 은 $M$ 으로 잰 [Kolmogorov 복잡도](kolmogorov-complexity.md)다. Martin-Löf 무작위성 문서의 Schnorr 정리에서 보편 기계를 계산가능 측도 기계 전체로 바꾼 꼴이다.

## Turing 차수에 따른 일치

수열 $x$ 의 [Turing 차수](turing-degrees.md)가 $x^\prime\ge_T\emptyset^{\prime\prime}$ 인 높은 차수(high degree)가 아니면, $x$ 가 Schnorr 무작위인 것과 계산가능 무작위인 것과 Martin-Löf 무작위인 것이 같다. 높은 차수 안에는 세 개념을 가르는 수열이 모두 있다.[^5]

# 활용

- Lebesgue 미분정리. $\lbrack 0,1\rbrack$ 위에서 적분 노름으로 계산 가능하게 근사되는 함수 $f$ 에 대해, 점 $x$ 를 중심으로 한 구간에서 $f$ 의 평균이 $f(x)$ 로 수렴하는 것이 모든 그런 $f$ 에서 성립하는 점은 정확히 Schnorr 무작위인 점이다.[^6] 여기서 $f(x)$ 는 $f$ 를 근사하는 계산가능 함수열의 극한으로 정한 값이다.
- [에르고딕 정리](ergodic-theorem.md). 원자 없는 계산 가능한 확률공간에서, 점이 Schnorr 무작위인 것은 그 점이 모든 계산 가능한 혼합(mixing) 변환에 대해 전형적(typical)인 것, 곧 계산 가능한 유계 함수의 Birkhoff 평균이 적분값으로 수렴하는 것과 같다[^7]. 혼합보다 약한 에르고딕 조건만으로는 이 동치를 얻지 못한다고 저자들은 적는다[^7].
- 계산가능 해석학의 미분가능성. $\lbrack 0,1\rbrack$ 위의 계산 가능한 단조 함수가 모두 미분 가능한 점은 정확히 계산가능 무작위인 점이다.[^8]

[^1]: Rod G. Downey and Denis R. Hirschfeldt, *Algorithmic Randomness and Complexity*, Springer, 2010, ISBN 978-0-387-95567-4, 7.1절.
[^2]: Claus-Peter Schnorr, *Zufälligkeit und Wahrscheinlichkeit*, Lecture Notes in Mathematics 218, Springer, 1971, ISBN 978-3-540-05566-2, DOI 10.1007/BFb0112458.
[^3]: Yongge Wang, *Randomness and Complexity*, PhD thesis, Universität Heidelberg, 1996, 정리 3.2.2, https://webpages.charlotte.edu/yonwang/papers/thesis.pdf
[^4]: Rod G. Downey and Evan J. Griffiths, "Schnorr randomness", *Journal of Symbolic Logic* 69 (2004), 533–554, DOI 10.2178/jsl/1082418542.
[^5]: André Nies, Frank Stephan, and Sebastiaan A. Terwijn, "Randomness, relativization and Turing degrees", *Journal of Symbolic Logic* 70 (2005), 515–535, DOI 10.2178/jsl/1120224726. 명제 4.1 과 정리 4.2.
[^6]: Noopur Pathak, Cristóbal Rojas, and Stephen G. Simpson, "Schnorr randomness and the Lebesgue differentiation theorem", *Proceedings of the American Mathematical Society* 142 (2014), 335–349, DOI 10.1090/S0002-9939-2013-11710-7.
[^7]: Péter Gács, Mathieu Hoyrup, and Cristóbal Rojas, "Randomness on computable probability spaces—a dynamical point of view", *Theory of Computing Systems* 48 (2011), 465–485, DOI 10.1007/s00224-010-9263-x, arXiv:0902.1939.
[^8]: Vasco Brattka, Joseph S. Miller, and André Nies, "Randomness and differentiability", *Transactions of the American Mathematical Society* 368 (2016), 581–605, DOI 10.1090/tran/6484, arXiv:1104.4465.

# 연관 문서

## 선수지식

- [Martin-Löf 무작위성](martin-lof-randomness.md)

## 더 알아보기

- [Kurtz 무작위성](kurtz-randomness.md)
- [Ville 정리](ville-theorem.md)

#computation #logic #measure_theory #information_theory
