# 선형 되먹임 자리이동 레지스터

# 개요

**선형 되먹임 자리이동 레지스터(linear feedback shift register, LFSR)** 는 칸 몇 개에 담긴 비트를 한 칸씩 밀면서, 비게 된 칸을 기존 칸들의 정해진 합으로 채우는 장치다. 칸 네 개에 $0001$ 이 들어 있고 새 비트를 맨 앞 두 칸의 합을 $2$ 로 나눈 나머지로 채우면, 장치는 $15$ 걸음마다 같은 상태로 돌아오며 그 사이에 무작위처럼 보이는 비트열을 낸다. 덧셈과 자리이동만 쓰므로 회로로 만들기 쉽고, 어떤 합을 쓰면 주기가 가장 길어지는지가 문제다. LFSR 의 이론은 내보내는 수열을 [선형 점화식](linear-recurrences.md)으로 보고, 점화식의 특성다항식으로 그 주기를 정한다.

# 직관

칸 네 개에 비트 $s_0s_1s_2s_3=0001$ 이 들어 있다. 한 걸음마다 맨 앞의 $s_i$ 를 내보내고 나머지를 한 칸씩 당기고, 맨 뒤에 $s_{i+4}=s_{i+1}+s_i$ ($\bmod 2$)를 넣는다. 처음 몇 걸음을 해 보면 $s_4=0$, $s_5=0$, $s_6=1$, $s_7=1$ 이고, 계속하면 내보낸 비트가 $000100110101111$ 다음에 다시 $0001$ 로 돌아온다.

네 칸의 상태는 $2^4=16$ 가지이고, 상태가 $0000$ 이면 계속 $0000$ 이다. 그래서 영이 아닌 상태에서 출발한 수열의 주기는 $15$ 를 넘지 못한다. 위 규칙은 영이 아닌 상태 $15$ 개를 모두 한 번씩 지나 이 상한에 닿는다.

규칙을 $s_{i+4}=s_{i+2}+s_i$ 로 바꾸면 $0001$ 에서 출발한 수열은 $000101$ 을 되풀이해 주기가 $6$ 에 그친다. 어떤 규칙이 상한에 닿는지는 규칙에서 나오는 다항식 $x^4+x+1$ 과 $x^4+x^2+1$ 의 차이로 정해진다.

# 정의

## 레지스터와 점화식

길이 $n$ 인 LFSR 은 [유한체](finite-fields.md) $\mathbb F_q$ 의 되먹임 계수 $c_0,\dots,c_{n-1}\in\mathbb F_q$ 로 정해지고, 상태 $(s_i,\dots,s_{i+n-1})\in\mathbb F_q^n$ 을 $(s_{i+1},\dots,s_{i+n})$ 으로 바꾼다. 여기서

$$
s_{i+n}=\sum_{j=0}^{n-1}c_js_{i+j}
$$

이다. $c_0\ne 0$ 이면 상태 변환이 가역이다. 다항식

$$
f(x)=x^n-\sum_{j=0}^{n-1}c_jx^j
$$

를 이 LFSR 의 **특성다항식(characteristic polynomial)** 이라 한다. 직관의 레지스터는 $q=2$, $n=4$, $c_0=c_1=1$, $c_2=c_3=0$ 이고, $\mathbb F_2$ 에서 $-1=1$ 이므로 특성다항식이 $x^4+x+1$ 이다.

## 원시 다항식과 최대 길이 수열

차수 $n$ 인 $\mathbb F_q$ 위의 기약다항식 가운데 근이 $\mathbb F_{q^n}$ 의 곱셈군을 생성하는 것을 **원시 다항식(primitive polynomial)** 이라 한다. 특성다항식이 원시 다항식인 LFSR 이 영이 아닌 초깃값에서 내는 수열을 **최대 길이 수열(maximum length sequence, m-sequence)** 이라 한다. $x^4+x+1$ 은 $\mathbb F_2$ 위에서 기약이고 근 $\alpha$ 가 $\alpha^{15}=1$, $\alpha^3\ne 1$, $\alpha^5\ne 1$ 을 만족해 위수가 $15$ 이므로 원시 다항식이고, 직관의 $000100110101111$ 의 반복이 최대 길이 수열이다.

## 선형 복잡도

수열 $s$ 를 내는 가장 짧은 LFSR 의 길이를 $s$ 의 **선형 복잡도(linear complexity)** 라 한다. $1,1,1,\dots$ 은 $s_{i+1}=s_i$ 로 나오므로 선형 복잡도가 $1$ 이고, 직관의 주기 $15$ 수열은 길이 $3$ 이하의 LFSR 로 나오지 않아 선형 복잡도가 $4$ 다. 길이 $N$ 인 유한 수열의 선형 복잡도와 그 LFSR 은 [Berlekamp–Massey 알고리즘](berlekamp-massey.md)이 $O(N^2)$ 번의 체 연산으로 구한다[^1].

# 성질

## 주기

$c_0\ne 0$ 이면 출력 수열은 순수 주기적이다. 특성다항식 $f$ 가 기약이면 영이 아닌 초깃값에서 주기는 $f$ 의 근 $\alpha\in\mathbb F_{q^n}$ 의 곱셈 위수와 같고, 따라서 $q^n-1$ 을 나눈다. 주기가 $q^n-1$ 인 것과 $f$ 가 원시 다항식인 것이 동치다.

출력 수열 전체는 점화식을 만족하는 수열들의 $n$ 차원 공간을 이루고, $f$ 가 기약이면 이 공간의 원소는 어떤 $\beta\in\mathbb F_{q^n}$ 에 대해 $s_i=\mathrm{Tr}(\beta\alpha^i)$ 로 쓰인다. $\mathrm{Tr}$ 은 $\mathbb F_{q^n}$ 에서 $\mathbb F_q$ 로 가는 대각합 사상(trace map)이다. $\beta\ne 0$ 이면 $s$ 를 $k$ 칸 민 수열이 $s$ 와 같은 것은 $\alpha^k=1$ 인 것과 동치이므로 주기가 $\alpha$ 의 위수다.

직관 절의 $x^4+x+1$ 은 원시 다항식이라 주기가 $15$ 이고, $x^4+x^2+1=(x^2+x+1)^2$ 은 기약이 아니라 주기가 짧다.

## 원시 다항식의 수

$\mathbb F_q$ 위의 차수 $n$ 원시 다항식의 수는 $\varphi(q^n-1)/n$ 이다. $\varphi$ 는 Euler 함수(Euler's totient function)다. $q=2$, $n=4$ 이면 $\varphi(15)/4=2$ 이고, 두 다항식은 $x^4+x+1$ 과 $x^4+x^3+1$ 이다.

$\mathbb F_{q^n}^\times$ 의 생성원은 $\varphi(q^n-1)$ 개이고, 생성원 하나의 [최소다항식](minimal-polynomial.md)은 차수가 $n$ 이며 근 $n$ 개가 모두 생성원이다. 그래서 생성원이 원시 다항식 하나에 $n$ 개씩 대응한다. 모든 $n$ 에 대해 이 수가 양수이므로 최대 길이 수열은 모든 길이에 존재한다.

## 최대 길이 수열의 성질

$q=2$ 이고 주기를 $N=2^n-1$ 이라 한다. 다음은 S. W. Golomb 이 정리한 성질이다[^2].

- 한 주기 안에서 영이 아닌 길이 $n$ 비트열이 모두 정확히 한 번씩 나타난다. 그래서 $1$ 이 $2^{n-1}$ 번, $0$ 이 $2^{n-1}-1$ 번 나오는 균형 성질(balance property)이 성립한다.
- 수열과 그것을 $k$ 칸 민 수열의 합은 $k\not\equiv 0\pmod N$ 이면 같은 수열을 다른 만큼 민 것이다.
- 비트 $b$ 를 $(-1)^b$ 로 바꾼 수열의 자기상관(autocorrelation) $\sum_{i=0}^{N-1}(-1)^{s_i+s_{i+k}}$ 는 $k\equiv 0$ 이면 $N$, 아니면 $-1$ 이다. 앞의 성질과 균형 성질에서 바로 나온다.

## 선형 복잡도와 예측

선형 복잡도가 $L$ 인 수열은 연속한 $2L$ 항에서 되먹임 계수가 정해지고 그 뒤 전체가 계산된다. 최대 길이 수열은 통계적 성질이 [균등분포](uniform-distribution.md)에 가깝지만 선형 복잡도가 $n$ 이라 $2n$ 비트로 예측된다.

# 활용

- [de Bruijn 수열](de-bruijn-sequences.md). 최대 길이 수열에서 $0$ 이 $n-1$ 번 이어진 자리에 $0$ 하나를 넣으면 de Bruijn 수열이 된다.
- 순환 중복 검사(cyclic redundancy check, CRC). 메시지를 다항식으로 보고 생성다항식으로 나눈 나머지를 덧붙인다. 나눗셈이 LFSR 하나로 비트마다 상수 시간에 계산된다.
- 확산 스펙트럼 통신. GPS(global positioning system)의 민간용 거리 측정 부호는 길이 $10$ 인 LFSR 두 개의 출력을 더한 Gold 부호(Gold code)이고, 자기상관이 작아 수신기가 위성별 신호를 가른다.
- 스트림 암호(stream cipher). 최대 길이 수열은 선형 복잡도가 작아 그대로 키 수열로 쓰지 않는다. GSM(Global System for Mobile Communications)의 A5/1 은 길이 $19,22,23$ 인 LFSR 셋을 다수결로 불규칙하게 움직여 선형성을 깨뜨린다.

[^1]: J. L. Massey, "Shift-register synthesis and BCH decoding", IEEE Transactions on Information Theory 15(1) (1969), 122–127.
[^2]: S. W. Golomb, *Shift Register Sequences*, Holden-Day, 1967.

# 연관 문서

## 선수지식

- [유한체](finite-fields.md)
- [선형 점화식](linear-recurrences.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algorithms #field_theory #cryptography #information_theory
