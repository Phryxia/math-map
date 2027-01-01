# Martin-Löf 무작위성

# 개요

**Martin-Löf 무작위성(Martin-Löf randomness)** 은 끝없이 이어지는 $0$ 과 $1$ 의 수열 하나가 무작위라는 것의 정의다. 동전을 던져 얻은 수열에서 $0$ 의 비율이 $1/2$ 로 간다는 조건만으로는 $0101\cdots$ 이 걸러지지 않는다. 이런 규칙성을 하나씩 막는 조건을 더해도 다른 규칙성이 남는다. 이 정의는 컴퓨터 프로그램으로 기술되는 모든 검사를 통과하는 수열을 무작위라고 정해 이 문제를 한 번에 다룬다.

# 직관

무한 이진 수열 $x=x_1x_2x_3\dots$ 하나를 보고 무작위라고 부를 조건을 찾는다. $1$ 의 비율이 $1/2$ 에 수렴하는 것은 필요하다. 충분하지는 않다. $0101010101\dots$ 도 비율이 $1/2$ 다.

두 자리 블록 $00,01,10,11$ 의 빈도도 $1/4$ 씩이라고 요구한다. 그래도 세 자리에서 치우친 수열이 남는다. 모든 길이의 블록이 균등한 수열을 [정규수](normal-numbers.md)라 하는데, 자연수를 이진으로 차례로 이어 붙인 $0\thinspace 1\thinspace 10\thinspace 11\thinspace 100\dots$ 도 정규수이면서 계산 가능하다. 조건을 하나 더할 때마다 그것만 통과하는 수열이 나온다.

조건을 하나씩 더하는 일이 끝나지 않으므로 조건 전체를 한꺼번에 다룬다. 동전을 던지는 확률, 곧 균등측도로 재면 각 조건을 어기는 수열은 측도가 $0$ 인 집합을 이룬다. " $1$ 의 비율이 $1/2$ 가 아닌 수열" 의 집합은 측도 $0$ 이고, "두 자리 블록이 치우친 수열" 의 집합도 측도 $0$ 이다. 그러면 무작위를 "측도 $0$ 집합 전부를 피함" 으로 정의하고 싶지만, 한 점 집합 $\lbrace x\rbrace$ 도 측도 $0$ 이므로 그런 수열은 없다.

남는 길은 집합을 세는 범위를 좁히는 것이다. 어기는 수열의 집합을 실제로 기술할 수 있는 조건만 센다. 여기서 기술할 수 있다는 것은 그 집합을 덮는 접두사를 프로그램이 하나씩 내놓을 수 있다는 뜻이다.

접두사를 계산 가능하게 열거해 열린 집합 $U_n$ 을 만들고 측도가 $2^{-n}$ 이하로 줄어들게 한다. 그런 열의 교집합 전부를 피하는 수열이 Martin-Löf 무작위다.

# 정의

## Martin-Löf 검정

$2^{\mathbb N}$ 에 균등측도 $\mu$ 를 준다. 열린 집합의 열 $(U_n)\_{n\ge 1}$ 이 다음 둘을 만족하면 **Martin-Löf 검정(Martin-Löf test)** 이다.

- $(U_n)$ 이 균등하게 $\Sigma^0_1$ 이다. 곧 자연수와 유한 문자열의 쌍으로 된 계산가능 열거가능 집합 $W$ 가 있어 $U_n=\bigcup\lbrace \lbrack\sigma\rbrack:(n,\sigma)\in W\rbrace$ 이고, $\lbrack\sigma\rbrack$ 은 $\sigma$ 로 시작하는 수열 전체다.
- $\mu(U_n)\le 2^{-n}$ 이다.

수열 $x$ 가 $x\notin\bigcap_nU_n$ 이면 이 검정을 **통과(pass)** 한다. 모든 Martin-Löf 검정을 통과하는 $x$ 를 **Martin-Löf 무작위(Martin-Löf random)** 라 한다.

$U_n=\lbrack 0^n\rbrack$, 곧 $0$ 이 $n$ 개 이어진 문자열로 시작하는 수열 전체로 두면 $\mu(U_n)=2^{-n}$ 이고 $U_n$ 은 계산 가능하게 열거되므로 Martin-Löf 검정이다. $\bigcap_nU_n=\lbrace 000\dots\rbrace$ 이므로 $000\dots$ 은 Martin-Löf 무작위가 아니다. 직관 절의 $0101\dots$ 도 $U_n=\lbrack(01)^{n}\rbrack$ 으로 두면 $\mu(U_n)=2^{-2n}\le 2^{-n}$ 인 검정에 걸린다.

$\bigcap_nU_n$ 은 측도 $0$ 이고, 각 $U_n$ 의 여집합은 [Π⁰₁ 부류](pi01-classes.md)다. 검정 하나를 통과하는 수열 전체는 그 여집합들의 합집합이다.

## 보편 검정

균등하게 $\Sigma^0_1$ 인 열은 프로그램 번호 $e$ 로 모두 열거된다. $e$ 번째 열을 열거하다가 어느 $U_n$ 의 측도가 $2^{-n}$ 을 넘으려 하면 그 $U_n$ 의 열거를 멈춘다. 이렇게 자른 열을 $U^{(e)}$ 라 하면 $U^{(e)}$ 는 모두 Martin-Löf 검정이고, 모든 검정이 어떤 $U^{(e)}$ 로 나온다. $V_n=\bigcup_e U^{(e)}\_{n+e+1}$ 로 모으면 $\mu(V_n)\le 2^{-n}$ 이고 $(V_n)$ 도 Martin-Löf 검정이다. $\bigcap_nV_n$ 이 모든 검정의 교집합을 포함하므로, $x$ 가 Martin-Löf 무작위인 것은 $x\notin\bigcap_nV_n$ 과 같다. $(V_n)$ 을 **보편 검정(universal test)** 이라 한다.

# 성질

## 측도

보편 검정 하나로 판정이 끝나므로 무작위가 아닌 수열 전체가 측도 $0$ 집합 $\bigcap_nV_n$ 이다. 따라서 Martin-Löf 무작위인 수열의 측도는 $1$ 이다.

## Schnorr 정리

$x$ 가 Martin-Löf 무작위인 것은 다음을 만족하는 상수 $c$ 가 있는 것과 같다. 이것이 Schnorr 정리(Schnorr's theorem)다. Schnorr 는 이 특성화를 process complexity 라는 다른 복잡도로 보였고[^1], 아래 식은 접두사 없는 복잡도로 적은 판이다.

$$
K(x_1\dots x_n)\ge n-c\qquad(\text{모든 }n)
$$

$K$ 는 접두사 없는 [Kolmogorov 복잡도](kolmogorov-complexity.md)다. 한 방향은 $K(\sigma)\lt\vert\sigma\vert-c$ 인 $\sigma$ 의 원기둥 $\lbrack\sigma\rbrack$ 을 모아 $U_c$ 를 만드는 것이다. 이런 $\sigma$ 에서는 $2^{-\vert\sigma\vert}\lt 2^{-K(\sigma)-c}$ 이고, 접두사 없는 프로그램의 Kraft 부등식 $\sum_\sigma 2^{-K(\sigma)}\le 1$ 에서 $\mu(U_c)\le 2^{-c}$ 가 된다. $K$ 를 위에서 근사하며 $\sigma$ 를 열거할 수 있으므로 $(U_c)$ 는 검정이다. 다른 방향은 보편 검정 $V_n$ 에 들어가는 문자열마다 길이 $\vert\sigma\vert-n$ 정도의 부호어를 주는 것이다. 부호어 길이의 $2^{-\text{길이}}$ 합이 $1$ 이하가 되도록 잡을 수 있어 접두사 없는 부호를 짓고, 그 부호로 $V_n$ 에 든 수열의 접두사가 $n$ 비트쯤 압축된다.

## 무작위 수열의 거동

Martin-Löf 무작위 수열 $x$ 에서는 다음이 성립한다.

- $1$ 의 비율이 $1/2$ 에 수렴하고 모든 블록 빈도가 균등하다. 길이 $m$ 의 접두사에서 비율이 $1/2$ 에서 $\varepsilon$ 이상 벗어날 확률은 $m$ 에 대해 지수적으로 작아지므로, [큰 수의 법칙](law-of-large-numbers.md)을 어기는 수열을 덮는 열린 집합들을 측도 상한까지 계산하며 지을 수 있고, 그 열이 Martin-Löf 검정이 된다.
- $x$ 는 계산 가능하지 않다. $x$ 가 계산 가능하면 $U_n=\lbrack x_1\dots x_n\rbrack$ 이 검정이 되고 $x$ 는 그 검정에 걸린다.
- 접두사 $x_1\dots x_n$ 의 복잡도가 $n-c$ 아래로 내려가지 않으므로 어느 접두사도 상수보다 많이 압축되지 않는다.

## Chaitin 상수

접두사 없는 보편 기계 $M$ 이 멈출 확률 $\Omega=\sum_{M(p)\downarrow}2^{-\vert p\vert}$ 의 이진 전개는 Martin-Löf 무작위다. $\Omega$ 의 처음 $n$ 비트를 알면, 멈추는 프로그램을 차례로 찾아 $2^{-\vert p\vert}$ 의 합이 그 근삿값을 넘을 때까지 기다려 길이 $n$ 이하 프로그램의 정지 여부를 모두 읽어낼 수 있다. 그러면 길이 $n$ 이하 프로그램이 내놓지 않는 문자열 하나를 출력할 수 있다. $\Omega$ 의 처음 $n$ 비트를 $n-c$ 비트 미만으로 적는 프로그램이 있으면 이 출력이 길이 $n$ 이하 프로그램으로 나와 모순이므로, $K(\Omega_1\dots\Omega_n)\ge n-c$ 이고 Schnorr 정리의 조건이 성립한다.

## 차수

Kučera–Gács 정리는 모든 수열이 어떤 Martin-Löf 무작위 수열에 Turing 환원된다고 말한다[^2]. 무작위 수열이라고 해서 계산할 수 있는 것이 적은 것은 아니다. 반대로 $\Omega$ 의 [Turing 차수](turing-degrees.md)는 $0'$ 이고, [정지 문제](halting-problem.md)와 같은 정보를 담는 무작위 수열이 있다.

# 활용

## 개별 수열에 적용하는 확률 정리

큰 수의 법칙과 반복 로그 법칙은 확률 $1$ 로 성립한다는 진술이다. 그 예외집합이 실효적으로 기술되면 Martin-Löf 무작위 수열 하나하나에서 결론이 성립한다고 말할 수 있다. 측도에 대한 진술이 개별 대상에 대한 진술로 바뀐다.

## 기저 정리와 무작위성

$\Pi^0_1$ 부류의 기저 정리는 공집합이 아닌 부류에서 성질이 좋은 원소를 고른다. 무작위가 아닌 수열 전체를 덮는 $V_n$ 의 여집합이 $\Pi^0_1$ 부류이므로, 무작위 수열의 존재가 그 부류가 공집합이 아니라는 것으로 환원된다.

## 압축 불가능성의 기준

자료 압축의 한계는 분포의 엔트로피로 정해진다. 접두사 복잡도는 분포 없이 문자열 하나를 가장 짧게 적는 길이이고 계산 불가능하며, 무작위 수열은 접두사가 상수보다 많이 압축되지 않는 경우다. [무손실 부호화 정리](source-coding.md)가 분포에 대해 주는 하한을 개별 수열에 대해 다시 쓴 것이 Schnorr 정리의 조건이다.

[^1]: Schnorr, C. P. "Process complexity and effective random tests", *Journal of Computer and System Sciences* 7 (1973), 376–388, DOI 10.1016/S0022-0000(73)80030-3.
[^2]: Nies, A. *Computability and Randomness*, Oxford Logic Guides 51, Oxford University Press, 2009, ISBN 978-0-19-923076-1, 3.3절.

# 연관 문서

## 선수지식

- [Π⁰₁ 부류](pi01-classes.md)
- [Kolmogorov 복잡도](kolmogorov-complexity.md)

## 더 알아보기

- [Schnorr 무작위성](schnorr-randomness.md)
- [van Lambalgen 정리](van-lambalgen-theorem.md)

#computation #information_theory #logic #measure_theory
