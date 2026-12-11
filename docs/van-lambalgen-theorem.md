# van Lambalgen 정리

# 개요

**van Lambalgen 정리(van Lambalgen's theorem)** 는 두 무한 이진 수열을 한 자리씩 번갈아 섞은 수열이 무작위인 것과, 한 수열이 무작위이고 다른 수열이 첫 수열을 알고도 예측할 수 없는 것이 같다는 정리다. 동전 두 개를 따로 던진 기록 $A$ 와 $B$ 를 $A_0B_0A_1B_1\cdots$ 로 섞을 때, $B$ 가 $A$ 를 그대로 베낀 것이면 $A$ 와 $B$ 가 각각 무작위여도 섞은 수열은 짝을 이룬 자리마다 같은 글자가 와서 무작위가 아니다. 이 정리는 그런 의존을 $B$ 가 $A$ 를 신탁으로 쓰는 검정에 걸린다는 조건으로 잡아, 섞은 수열의 무작위성을 두 수열의 무작위성으로 나눈다.

# 직관

[Martin-Löf 무작위성](martin-lof-randomness.md)의 검정은 계산 가능하게 열거되는 열린 집합의 열이다. $A$ 와 $B$ 가 각각 Martin-Löf 무작위여도, $B=A$ 이면 섞은 수열 $A_0A_0A_1A_1\cdots$ 은 다음 검정에 걸린다. $U_n$ 을 길이 $2n$ 의 접두사가 짝마다 같은 글자로 된 수열 전체로 두면, 그런 접두사는 $2^n$ 개이고 각각 측도가 $2^{-2n}$ 이므로 $U_n$ 의 측도가 $2^{-n}$ 이다.

$B$ 혼자 보면 이 의존은 보이지 않는다. $A$ 를 신탁으로 쓰는 기계라면 $B$ 의 다음 자리가 $A$ 의 같은 자리와 같다는 것을 이용해 $B$ 를 거르는 검정을 만들 수 있다. 그래서 섞은 수열이 무작위이려면 $B$ 가 $A$ 를 신탁으로 쓰는 검정까지 모두 통과해야 하고, van Lambalgen 정리는 이 조건과 $A$ 의 무작위성으로 충분하다고 말한다.

# 정의

## 섞은 수열

두 무한 이진 수열 $A,B$ 에 대해 $A\oplus B$ 는 짝수 번째 자리에 $A$ 를, 홀수 번째 자리에 $B$ 를 둔 수열이다.

$$
(A\oplus B)\_{2k}=A_k,\qquad(A\oplus B)\_{2k+1}=B_k\qquad(k\ge 0)
$$

$A=000\cdots$, $B=111\cdots$ 이면 $A\oplus B=0101\cdots$ 이다.

## 상대 무작위성

[Turing 차수](turing-degrees.md) 문서의 신탁(oracle)으로 수열 $A$ 를 쓰는 기계가 열거하는 열린 집합의 열 $(U_n)$ 이 $\mu(U_n)\le 2^{-n}$ 을 만족하면 $A$ 에 대한 Martin-Löf 검정이라 한다. 그런 검정을 모두 통과하는 수열을 **$A$ 에 대해 무작위(Martin-Löf random relative to A)** 라 한다.

직관 절의 $B=A$ 는 $A$ 에 대해 무작위가 아니다. $A$ 를 신탁으로 $U_n=\lbrack A_0\cdots A_{n-1}\rbrack$ 을 열거하면 측도가 $2^{-n}$ 이고 $B$ 는 모든 $U_n$ 에 든다. 신탁 $A$ 가 계산 가능하면 $A$ 에 대해 무작위인 것과 Martin-Löf 무작위인 것이 같다.

# 성질

## 정리

다음 둘은 동치다.[^1]

- $A\oplus B$ 가 Martin-Löf 무작위다.
- $A$ 가 Martin-Löf 무작위이고 $B$ 가 $A$ 에 대해 무작위다.

증명의 요지. 둘째에서 첫째로 가는 방향의 대우를 본다. $A\oplus B$ 가 검정 $(U_n)$ 에 걸린다고 하자. 수열 $X$ 마다 단면 $S_n(X)=\lbrace Y:X\oplus Y\in U_{2n}\rbrace$ 을 둔다. 단면의 측도가 $2^{-n}$ 보다 큰 $X$ 를 모은 집합 $W_n$ 은 계산 가능하게 열거되고, [Fubini–Tonelli 정리](fubini-tonelli.md)로 $\mu(W_n)\le 2^{-n}$ 이다.

$A$ 가 무한히 많은 $W_n$ 에 들면 $A$ 가 무작위가 아니다. 유한히 많은 $W_n$ 에만 들면 큰 $n$ 의 단면 $S_n(A)$ 이 $B$ 를 거르는 $A$ 에 대한 검정이 된다.

첫째에서 둘째로 가는 방향도 대우로 본다. $A$ 가 검정 $(V_n)$ 에 걸리면 $\lbrace X\oplus Y:X\in V_n\rbrace$ 이 $A\oplus B$ 를 거르는 검정이다. $B$ 가 $A$ 에 대한 검정 $(V_n^A)$ 에 걸리면, 모든 신탁 $X$ 에서 측도가 $2^{-n}$ 이하가 되도록 검정을 자른 뒤 $\lbrace X\oplus Y:Y\in V_n^X\rbrace$ 를 모은다. Fubini–Tonelli 정리로 그 측도가 $2^{-n}$ 이하이고 $A\oplus B$ 가 모든 단계에 든다.

## 대칭성

정리를 $B\oplus A$ 에 쓰면 $A\oplus B$ 가 무작위인 것은 $B$ 가 무작위이고 $A$ 가 $B$ 에 대해 무작위인 것과도 같다. $A\oplus B$ 와 $B\oplus A$ 는 자리를 맞바꾼 것이라 둘 중 하나가 무작위이면 다른 하나도 무작위이기 때문이다. 그러므로 $A$ 가 무작위이고 $B$ 가 $A$ 에 대해 무작위이면, $A$ 도 $B$ 에 대해 무작위다.

## Schnorr 무작위성

[Schnorr 무작위성](schnorr-randomness.md)에서는 신탁을 붙이는 방법을 위와 같이 하면 둘째에서 첫째로 가는 방향이 성립하지 않는다.[^2] 신탁마다 검정의 측도를 계산하는 프로그램이 신탁에 균등하게 하나로 주어지도록 상대화를 바꾸면 정리가 다시 성립한다.[^3]

# 활용

- 무작위 수열의 부분열. $A\oplus B$ 가 무작위이면 정리로 $A$ 와 $B$ 가 각각 무작위다. 무작위 수열의 짝수 자리만 뽑은 수열과 홀수 자리만 뽑은 수열은 무작위이고, 서로에 대해서도 무작위다. Martin-Löf 무작위성 문서의 Chaitin 상수 $\Omega$ 의 짝수 자리와 홀수 자리가 그 예다.
- 무작위 수열의 계산 능력. 무작위 $A\oplus B$ 에서 $A$ 와 $B$ 는 서로를 계산하지 못한다. $B$ 가 $A$ 를 계산하면 $A$ 가 $B$ 에 대해 계산 가능해져 $B$ 에 대해 무작위일 수 없기 때문이다. 이로부터 [Turing 차수](turing-degrees.md)가 서로 비교되지 않는 무작위 수열 쌍이 나온다.

[^1]: Michiel van Lambalgen, *Random Sequences*, PhD thesis, University of Amsterdam, 1987.
[^2]: Liang Yu, "When van Lambalgen's theorem fails", *Proceedings of the American Mathematical Society* 135 (2007), 861–864.
[^3]: Kenshi Miyabe and Jason Rute, "Van Lambalgen's theorem for uniformly relative Schnorr and computable randomness", *Proceedings of the 12th Asian Logic Conference*, World Scientific, 2013, 251–270.

# 연관 문서

## 선수지식

- [Martin-Löf 무작위성](martin-lof-randomness.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #logic #measure_theory
