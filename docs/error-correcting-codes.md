# 오류정정부호

# 개요

**오류정정부호(error-correcting code)** 는 메시지에 계산된 잉여 정보를 더해 몇 개의 비트가 망가져도 원래 메시지를 되찾게 하는 부호다. 흠집 난 CD(compact disc) 에서 몇 비트가 뒤집혀 읽혀도 음악이 그대로 재생되려면, 뒤집힌 위치를 모르는 채로 원래 비트를 알아내야 한다. 오류정정부호는 실제로 쓰는 문자열들을 서로 멀리 떨어뜨려 두고, 받은 문자열에 가장 가까운 것을 원래 메시지로 읽는다.

# 직관

통신 선로와 저장 장치는 비트를 가끔 뒤집으므로, 보낼 비트에 여분의 비트를 더해 보낸다.

착상은 기하적이다. 가능한 모든 문자열이 놓인 공간에서 실제로 쓰는 부호어를 서로 멀찍이 떨어뜨리면 몇 글자가 바뀐 문자열이라도 원래 부호어가 가장 가깝다. 부호 설계는 서로 먼 점들을 많이 배치하는 문제가 된다.

## 반복부호의 비용

같은 비트를 세 번씩 보내면 다수결로 한 비트 오류를 고칠 수 있지만 전송량이 세 배가 된다. 여러 비트를 한꺼번에 보고 패리티를 계산하면 더 싸다. [Hamming 부호](hamming-codes.md)는 4 비트를 7 비트로 늘려 한 비트 오류를 고치고, 반복부호로 같은 능력을 얻으려면 12 비트가 필요하다.

## Hamming 공

부호어마다 반지름 $t$ 인 공, 곧 거리 $t$ 이내의 문자열 전체를 생각한다. 이 공들이 겹치지 않으면 $t$ 개까지의 오류를 고칠 수 있다. 공간의 크기가 유한하므로 공의 개수와 크기에 한계가 있고 그것이 부호의 성능 한계다.

# 정의

## Hamming 거리와 부호

$F_q$ 를 원소가 $q$ 개인 유한체라 하자. 두 벡터의 **Hamming 거리(Hamming distance)** 는 값이 다른 좌표의 개수이고, **무게(weight)** 는 0 이 아닌 좌표의 개수다. 식으로는 다음 두 식이다.

$$
\begin{gathered}
d(x,y)=\lvert\lbrace i:x_i\neq y_i\rbrace\rvert\cr
w(x)=d(x,0)
\end{gathered}
$$

부분집합 $C \subseteq \mathbb F_q^n$ 을 **부호(code)**, 그 원소를 **부호어(codeword)** 라 한다. $C$ 의 **최소거리(minimum distance)** 는 서로 다른 두 부호어 사이 거리의 최솟값이다.

$\mathbb F_2^5$ 에서 $d(10110,10011)=2$ 이고 $w(10110)=3$ 이다. 직관 절의 세 번 반복하는 부호 $C=\lbrace 000,111\rbrace$ 은 최소거리가 $3$ 이다.

## 선형부호

$C$ 가 [유한체](finite-fields.md) 위 [벡터 공간](vector-spaces.md) $F_q^n$ 의 $k$ 차원 부분공간이면 **선형부호(linear code)** 라 하고 $\lbrack n,k,d\rbrack_q$ 로 쓴다. $k/n$ 이 **부호율(code rate)** 이다.

행이 $C$ 의 기저인 $k\times n$ [행렬](matrices.md) $G$ 를 **생성행렬(generator matrix)** 이라 하고 메시지 $m$ 을 부호어 $c=mG$ 로 보낸다. $Hc^{\mathsf T}=0$ 인 것과 $c\in C$ 인 것이 같은 행렬 $H$ 를 **패리티 검사행렬(parity-check matrix)** 이라 한다. 수신어 $y$ 의 $Hy^{\mathsf T}$ 를 **신드롬(syndrome)** 이라 한다.

반복부호 $\lbrace 000,111\rbrace$ 은 $\lbrack 3,1,3\rbrack_2$ 선형부호이고 부호율은 $1/3$ 이다. 생성행렬은 $G=(1,1,1)$ 이고, 패리티 검사행렬은 두 행 $(1,1,0)$ 과 $(1,0,1)$ 로 된 $H$ 다. $y=101$ 을 받으면 신드롬은 $(1,0)$ 이다.

# 성질

## 최소 무게

선형부호에서는 두 부호어의 차가 다시 부호어이므로, 최소거리는 다음 값이다.

$$
d=\min_{c\in C,\thinspace c\neq0}w(c)
$$

그래서 모든 쌍 대신 0 이 아닌 부호어의 무게만 보면 된다. 수신어 $y=c+e$ 의 신드롬은 $Hy^{\mathsf T}=He^{\mathsf T}$ 이므로 오류 $e$ 만 반영한다. 위 예의 $y=101=111+010$ 에서 신드롬 $(1,0)$ 은 $e=010$ 의 신드롬과 같다.

## 정정 능력

최소거리가 $d$ 이면 $t = \lfloor (d-1)/2 \rfloor$ 개까지의 오류를 정정하고 $d-1$ 개까지 검출한다. 지워진 위치를 아는 소실이라면 $d-1$ 개까지 복구한다. 위치를 모르는 오류가 아는 소실보다 두 배 비싸다.

## 부호 매개변수의 상한

- **Singleton 한계.** $d \le n - k + 1$ 이다. 등호를 달성하는 부호가 **MDS(maximum distance separable)** 이고 잉여 기호 하나가 소실 하나를 막는다.
- **Hamming 한계.** 반지름 $t$ 인 공들이 겹치지 않으므로 다음 부등식이 성립한다.

$$
q^k\sum\binom{n}{i}(q-1)^i\le q^n
$$

합은 $i=0$ 부터 $t$ 까지 걸친다. 등호를 달성하면 완전부호이고 공간에 빈틈이 없다. Hamming 부호와 [Golay 부호](golay-codes.md)가 그런 예다. 완전부호는 드물다.

## Hamming 부호

패리티 검사행렬의 열을 $1$ 부터 $2^r-1$ 까지의 이진 표현으로 채우면 $\lbrack 2^r-1,2^r-1-r,3\rbrack$ 부호가 된다. 열이 모두 다르고 0 이 아니므로 어떤 두 열의 합도 0 이 아니어서 최소거리가 3 이다. 신드롬을 이진수로 읽으면 그 값이 오류가 난 위치의 번호다.

## Reed–Solomon 부호

메시지를 차수가 $k$ 미만인 다항식 $f$ 로 보고, 서로 다른 $n$ 개의 점에서 평가한 다음 값을 부호어로 삼는다.

$$
c=\big(f(x_1),\dots,f(x_n)\big)
$$

0 이 아닌 다항식의 근이 많아야 $k-1$ 개이므로 서로 다른 두 부호어는 최대 $k-1$ 개 위치에서만 일치하고, 따라서 $d \ge n-k+1$ 로 Singleton 한계를 달성하는 MDS 다. 복호 알고리즘은 [Reed–Solomon 부호](reed-solomon-codes.md)에서 다룬다.

복호는 보간이다. 남은 점이 $k$ 개면 그 점들을 지나는 차수 $k$ 미만 다항식이 유일하다. 위치를 모르는 오류까지 고치려면 [Berlekamp–Massey 알고리즘](berlekamp-massey.md)이나 Euclid 알고리즘으로 오류 위치 다항식을 먼저 찾는다.

같은 원리가 Shamir [비밀 분산](secret-sharing.md)이다. 비밀을 상수항에 숨기고 $n$ 명에게 평가값을 나눠 주면 $k$ 명이 모여야 복원되고 $k-1$ 명은 아무 정보도 얻지 못한다.

## 두 부호의 예

Hamming 쪽은 부호어가 $2^4$ 개이고 최소거리가 3 이라 $\lbrack 7,4,3\rbrack$ 이다. Reed–Solomon 쪽은 $n-k=3$ 이므로 여섯 기호 중 셋이 사라져도 복구한다. 이 값이 Singleton 한계가 허용하는 최대치다.

# 활용

- QR 코드(quick response code)는 Reed–Solomon 을 써서 그림이 겹치거나 일부가 찢겨도 읽힌다. CD, DVD(digital versatile disc), 위성 통신, 휴대전화 통신, 플래시 메모리 컨트롤러가 오류정정부호 위에서 돌아간다. 분산 저장 시스템은 복제 대신 소실 부호로 같은 내구성을 적은 용량에 얻는다. RAID(redundant array of independent disks) 6 이 그 예다.
- Shannon 의 [채널 부호화 정리](channel-coding.md)로 채널 용량보다 낮은 부호율이면 오류 확률을 0 에 가깝게 만드는 부호가 존재하지만 구성은 나오지 않는다. 대수적 구성과 반복 복호 기반 부호가 그 간극을 메웠다. 앞쪽은 Hamming, BCH(Bose–Chaudhuri–Hocquenghem), Reed–Solomon 이고 뒤쪽은 LDPC(low-density parity-check), Turbo, Polar 다. [무손실 부호화](source-coding.md)가 잉여를 제거한다면 오류정정부호는 잉여를 계산해 다시 넣는다.
- 암호 프로토콜은 소실 부호와 비밀분산이 같은 구성임을 쓴다. 부호이론의 거리 한계는 조합론의 설계 이론, [격자](lattices.md) 문제, 계산복잡도의 하드니스 증폭에 나타난다. 확률적 검증 가능 증명과 [영지식 증명](zero-knowledge-proofs.md)은 부호를 다항식 평가로 보는 관점을 쓴다.

# 연관 문서

## 선수지식

- [유한체](finite-fields.md)
- [벡터 공간](vector-spaces.md)

## 더 알아보기

### 부호의 구성과 복호

- [Hamming 부호](hamming-codes.md)
- [Golay 부호](golay-codes.md)
- [Reed–Muller 부호](reed-muller-codes.md)
- [Berlekamp–Massey 알고리즘](berlekamp-massey.md)
- [Reed–Solomon 부호](reed-solomon-codes.md)

### 무게 분포와 크기의 상한

- [MacWilliams 항등식](macwilliams-identity.md)
- [Delsarte 선형계획 상한](delsarte-lp-bound.md)

### 다른 분야로 이어지는 문서

- [채널 부호화 정리](channel-coding.md)
- [구 채우기](sphere-packing.md)
- [양자 오류정정부호](quantum-error-correction.md)

#field_theory #linear_algebra #computation
